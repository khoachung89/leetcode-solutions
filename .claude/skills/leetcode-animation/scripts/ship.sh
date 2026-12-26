#!/usr/bin/env bash
# ship.sh [--fix] 1408 "one sentence: why the method works" [1413 "why" ...]
# For each problem: one commit and one merge commit. Then ONE atomic push puts them all on main and deletes their
# animation/<id> branches: either everything lands or nothing does.
# It works in an index of its own: it never switches branch, touches no other file, and can run while you write the next ones.
# Push or pull requests (one per problem, merged at once, GitHub deletes the branch; needs gh)? The first line that fits decides:
#   VIA=pr or VIA=direct      -> that way
#   a cloud session (CLAUDE_CODE_REMOTE=true: it may neither delete a branch nor push main) -> pull requests
#   the push was refused with 403 earlier (remembered in build/anim-check/ship-by-pr)       -> pull requests
#   otherwise                 -> push; if it is refused with 403, remember that and go on with pull requests
# ship.sh --way prints the choice.
# --fix : the animation is already on main; replace it (the sentence says what was wrong).
cd "$(git rev-parse --show-toplevel)" || exit 1
here=.claude/skills/leetcode-animation/scripts
remembered=build/anim-check/ship-by-pr
way=${VIA:-direct}; [ -z "$VIA" ] && { [ "$CLAUDE_CODE_REMOTE" = true ] || [ -f $remembered ]; } && way=pr
[ "$1" = --way ] && { echo "$way"; exit 0; }
fix=; [ "$1" = --fix ] && { fix=1; shift; }
who=${COAUTHOR:-Claude <noreply@anthropic.com>}
usage='usage: ship.sh [--fix] 1408 "why" 1413 "why" ...'
{ [ $# = 0 ] || [ $(($# % 2)) = 1 ]; } && { echo "$usage"; exit 1; }
ids=(); whys=()
while [ $# -gt 0 ]; do ids+=("$(printf %04d "$((10#$1))")"); whys+=("$2"); shift 2; done
node "$here/check.js" --verify "${ids[@]}" || exit 1
message() { # message <index> : sets subject
  local id=${ids[$1]} title
  title=$(node -p 'JSON.parse(fs.readFileSync(process.argv[1], "utf8")).title' "$(folder "$id")/meta.json")
  subject="Add a bilingual step-by-step animation of $((10#$id)) $title [skip ci]"
  [ -z "$fix" ] || subject="Fix the animation of $((10#$id)) $title [skip ci]"
}
folder() { ls -d {easy,medium,hard}/"$1"-* 2>/dev/null | head -1; }
only_animations='^(tools/anim/[0-9]{4}\.js|(easy|medium|hard)/[^/]+/animation\.html)$'

by_pull_request() {
  command -v gh >/dev/null || { echo "main cannot be pushed from here and gh is missing, nothing landed: ${ids[*]}"; tail -5 <<<"$err"; return 1; }
  local repo tip i id c n k refs=() commits=() bad=0
  repo=$(git remote get-url origin | sed -E 's|\.git$||; s|.*[/:]([^/]+/[^/]+)$|\1|')
  git fetch -q origin main || return 1
  tip=$(git rev-parse origin/main)
  for i in "${!ids[@]}"; do
    id=${ids[i]}; message "$i"
    git read-tree "$tip" && git add "tools/anim/$id.js" "$(folder "$id")/animation.html" 2>/dev/null || { echo "$id: cannot add its files, nothing pushed"; return 1; }
    [ "$(git write-tree)" = "$(git rev-parse "$tip^{tree}")" ] && { echo "$id: same as on main, nothing pushed"; return 1; }
    c=$(git commit-tree "$(git write-tree)" -p "$tip" -m "$subject" -m "${whys[i]}" -m "Co-Authored-By: $who") || return 1
    [ "$(git diff --name-only "$tip" "$c" | grep -cE "$only_animations")" = "$(git diff --name-only "$tip" "$c" | wc -l | tr -d ' ')" ] || { echo "$id: unexpected files, nothing pushed"; return 1; }
    commits+=("$c"); refs+=("$c:refs/heads/animation/$id")
  done
  git push -q origin "${refs[@]}" || { echo "PUSH FAILED, nothing landed: ${ids[*]}"; return 1; }
  for i in "${!ids[@]}"; do
    id=${ids[i]}; message "$i"
    n=$(gh api "repos/$repo/pulls" -f title="$subject" -f head="animation/$id" -f base=main -f body="${whys[i]}

🤖 Generated with [Claude Code](https://claude.com/claude-code)" --jq .number) || { echo "$id: no pull request, NOT on main"; bad=1; continue; }
    for k in 1 2 3 4 5; do   # 405 = someone else's merge is just going in
      gh api -X PUT "repos/$repo/pulls/$n/merge" -f merge_method=merge -f commit_title="Merge animation/$id (#$n) [skip ci]" --silent 2>/dev/null && break; sleep $((k * 2))
    done
  done
  git fetch -q origin main
  for i in "${!ids[@]}"; do git merge-base --is-ancestor "${commits[i]}" origin/main && echo "${ids[i]} landed on main by pull request" || { echo "${ids[i]} NOT on main, its pull request is open"; bad=1; }; done
  return $bad
}

export GIT_INDEX_FILE; GIT_INDEX_FILE=$(git rev-parse --absolute-git-dir)/anim-ship-index   # overwritten on every run
refused='error: 403|not permitted|protected branch'
for try in 1 2 3 4 5 6 7 8; do
  git fetch -q origin main 2>/dev/null || { sleep 1; continue; }
  tip=$(git rev-parse origin/main); m=$tip; refs=()
  git read-tree "$tip" || exit 1
  if [ -z "$fix" ]; then
    heads=$(git ls-remote --heads origin 'refs/heads/animation/*')
    for id in "${ids[@]}"; do
      git cat-file -e "$tip:tools/anim/$id.js" 2>/dev/null && { echo "$id: already on main, nothing pushed (use --fix to replace it)"; exit 1; }
      grep -q "refs/heads/animation/$id$" <<<"$heads" || { echo "$id: there is no branch animation/$id, nothing pushed. Claim it first."; exit 1; }
      refs+=(":refs/heads/animation/$id")
    done
  fi
  for i in "${!ids[@]}"; do
    id=${ids[i]}; dir=$(folder "$id"); message "$i"
    git add "tools/anim/$id.js" "$dir/animation.html" 2>/dev/null || { echo "$id: cannot add its files, nothing pushed"; exit 1; }
    tree=$(git write-tree) || exit 1
    [ "$tree" = "$(git rev-parse "$m^{tree}")" ] && { echo "$id: same as on main, nothing pushed"; exit 1; }
    c=$(git commit-tree "$tree" -p "$m" -m "$subject" -m "${whys[i]}" -m "Co-Authored-By: $who") || exit 1
    m=$(git commit-tree "$tree" -p "$m" -p "$c" -m "Merge animation/$id [skip ci]") || exit 1
  done
  extra=$(git diff --name-only "$tip" "$m" | grep -vE "$only_animations")
  [ -n "$extra" ] && { echo "unexpected files, nothing pushed: $extra"; exit 1; }
  [ "$way" = pr ] && { by_pull_request; exit; }
  if err=$(git push -q --atomic origin "$m:refs/heads/main" "${refs[@]}" 2>&1); then
    for id in "${ids[@]}"; do echo "$id landed on main${refs:+, branch deleted}"; done
    exit 0
  fi
  if [ -z "$VIA" ] && grep -qiE "$refused" <<<"$err"; then
    echo "pushing to main or deleting a branch is refused here: using pull requests from now on"
    mkdir -p build/anim-check; touch $remembered; by_pull_request; exit
  fi
  sleep $((RANDOM % 3))   # someone pushed first: build the merges again on the new main
done
echo "PUSH FAILED, nothing landed: ${ids[*]}"; tail -5 <<<"$err"; exit 1
