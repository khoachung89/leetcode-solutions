#!/usr/bin/env bash
# ship.sh [--fix] 1408 "one sentence: why the method works" [1413 "why" ...]
# For each problem: one commit and one merge commit. Then ONE atomic push puts them all on main and deletes their
# animation/<id> branches: either everything lands or nothing does.
# It works in an index of its own: it never switches branch, touches no other file, and can run while you write the next ones.
# --fix : the animation is already on main; replace it (the sentence says what was wrong).
cd "$(git rev-parse --show-toplevel)" || exit 1
here=.claude/skills/leetcode-animation/scripts
fix=; [ "$1" = --fix ] && { fix=1; shift; }
who=${COAUTHOR:-Claude <noreply@anthropic.com>}
usage='usage: ship.sh [--fix] 1408 "why" 1413 "why" ...'
{ [ $# = 0 ] || [ $(($# % 2)) = 1 ]; } && { echo "$usage"; exit 1; }
ids=(); whys=()
while [ $# -gt 0 ]; do ids+=("$(printf %04d "$((10#$1))")"); whys+=("$2"); shift 2; done
node "$here/check.js" --verify "${ids[@]}" || exit 1
export GIT_INDEX_FILE; GIT_INDEX_FILE=$(git rev-parse --absolute-git-dir)/anim-ship-index   # overwritten on every run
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
    id=${ids[i]}; dir=$(ls -d {easy,medium,hard}/"$id"-* 2>/dev/null | head -1)
    title=$(node -p 'JSON.parse(fs.readFileSync(process.argv[1], "utf8")).title' "$dir/meta.json")
    git add "tools/anim/$id.js" "$dir/animation.html" 2>/dev/null || { echo "$id: cannot add its files, nothing pushed"; exit 1; }
    tree=$(git write-tree) || exit 1
    [ "$tree" = "$(git rev-parse "$m^{tree}")" ] && { echo "$id: same as on main, nothing pushed"; exit 1; }
    subject="Add a bilingual step-by-step animation of $((10#$id)) $title [skip ci]"
    [ -n "$fix" ] && subject="Fix the animation of $((10#$id)) $title [skip ci]"
    c=$(git commit-tree "$tree" -p "$m" -m "$subject" -m "${whys[i]}" -m "Co-Authored-By: $who") || exit 1
    m=$(git commit-tree "$tree" -p "$m" -p "$c" -m "Merge animation/$id [skip ci]") || exit 1
  done
  extra=$(git diff --name-only "$tip" "$m" | grep -vE '^(tools/anim/[0-9]{4}\.js|(easy|medium|hard)/[^/]+/animation\.html)$')
  [ -n "$extra" ] && { echo "unexpected files, nothing pushed: $extra"; exit 1; }
  if err=$(git push -q --atomic origin "$m:refs/heads/main" "${refs[@]}" 2>&1); then
    for id in "${ids[@]}"; do echo "$id landed on main${refs:+, branch deleted}"; done
    exit 0
  fi
  sleep $((RANDOM % 3))   # someone pushed first: build the merges again on the new main
done
echo "PUSH FAILED, nothing landed: ${ids[*]}"; tail -5 <<<"$err"; exit 1
