#!/usr/bin/env bash
# setup.sh [name] : run first in every session, and again any time (it repeats nothing that is done).
# It looks at this machine, prepares what is missing inside build/ (never outside it), brings the checkout up to
# date and prints how the other scripts will work here. The last line says where to go on.
here=$(cd "$(dirname "$0")" && pwd)
top=$(git rev-parse --show-toplevel) && cd "$top" || exit 1
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) os=windows;; Darwin) os=mac;; *) os=linux;; esac
[ "$CLAUDE_CODE_REMOTE" = true ] && cloud=1 || cloud=
command -v node >/dev/null || { echo "STOP: Node is missing"; exit 1; }
git fetch -q origin main || git fetch -q origin main || { echo "STOP: cannot fetch origin/main"; exit 1; }
echo "machine: $os${cloud:+, cloud container}, node $(node -v)"

# 1. where to work: a cloud container is a private copy; on someone's own computer their checkout is left alone
real() { (cd "$1" && pwd); }
if [ -z "$cloud" ] && [ "$(real "$(git rev-parse --git-dir)")" = "$(real "$(git rev-parse --git-common-dir)")" ]; then
  tree=build/worktrees/${1:-animation}
  if [ ! -e "$tree/.git" ]; then
    echo "making the worktree $tree (without book/)"
    git worktree add --detach --no-checkout "$tree" origin/main >/dev/null 2>&1 && git -C "$tree" sparse-checkout set .claude data tools easy medium hard && git -C "$tree" checkout -q --detach origin/main || { echo "STOP: could not make $tree"; exit 1; }
  fi
  cd "$tree" || exit 1
  echo "place: $tree, your own checkout stays as it is"
else echo "place: here"; fi

# 2. up to date: files of animations that are on main in the same form are in the way of a checkout, so drop those copies
git ls-files -o --exclude-standard -- tools/anim easy medium hard | while read -r f; do
  [ "$(git hash-object "$f")" = "$(git rev-parse -q --verify "origin/main:$f")" ] && rm -- "$f"
done
if git symbolic-ref -q HEAD >/dev/null; then git merge -q --ff-only origin/main 2>/dev/null; else git checkout -q --detach origin/main 2>/dev/null; fi
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && echo "up to date with main" || echo "NOTE: not on the newest main (local changes or commits), the scripts still work"

# 3. how pages are checked
[ -f .claude/skills/leetcode-animation/scripts/check.js ] && here=$PWD/.claude/skills/leetcode-animation/scripts
engine=$(node "$here/check.js" --engine)
if [ "$engine" = lite ] && ! node "$here/check.js" --tools; then
  echo "getting the check without a browser (jsdom and resvg, into build/anim-tools)"
  npm i --no-fund --no-audit --prefix build/anim-tools jsdom @resvg/resvg-js >/dev/null 2>&1
  node "$here/check.js" --tools || echo "STOP: no Chrome here and npm could not get jsdom and @resvg/resvg-js; set CHROME=/path/to/chrome"
fi
[ "$engine" = lite ] && echo "check: without a browser, letter widths are estimates" || echo "check: with Chrome"

# 4. how things get onto main
way=$(bash "$here/ship.sh" --way)
[ "$way" = pr ] && { command -v gh >/dev/null && echo "ship: one pull request per problem, merged at once" || echo "STOP: only pull requests are possible here, and gh is missing"; } || echo "ship: one push straight to main"
echo "go on in: $PWD"
