#!/usr/bin/env bash
# claim.sh 1408 1413 ... : reserve problems by creating the remote branch animation/<id>; prints claimed or TAKEN
cd "$(git rev-parse --show-toplevel)" || exit 1
git fetch -q origin main || git fetch -q origin main || exit 1
heads=$(git ls-remote --heads origin 'refs/heads/animation/*') || exit 1
files=$(git ls-tree -r --name-only origin/main)
refs=()
for a in "$@"; do
  id=$(printf %04d "$((10#$a))")
  if grep -q "refs/heads/animation/$id$" <<<"$heads"; then echo "$id TAKEN (branch exists)"
  elif grep -qE "^(tools/anim/$id\.js|(easy|medium|hard)/$id-[^/]*/animation\.html)$" <<<"$files"; then echo "$id TAKEN (animation on main)"
  elif ! grep -qE "^(easy|medium|hard)/$id-" <<<"$files"; then echo "$id UNKNOWN problem"
  else refs+=("origin/main:refs/heads/animation/$id"); fi
done
[ ${#refs[@]} = 0 ] && exit 0
# Only a line starting with * is a branch this push created. = (up to date) or ! (rejected) means someone was faster.
out=$(git push --porcelain origin "${refs[@]}" 2>/dev/null)
for r in "${refs[@]}"; do
  id=${r##*/}
  if grep "refs/heads/animation/$id" <<<"$out" | grep -q '^\*'; then echo "$id claimed"; else echo "$id TAKEN (someone was faster, or the push failed)"; fi
done
