#!/usr/bin/env bash
# peek.sh 1408 1413 ... : the solution, how it is judged and the first test cases, short enough to read six at once
cd "$(git rev-parse --show-toplevel)" || exit 1
for a in "$@"; do
  id=$(printf %04d "$((10#$a))"); d=$(ls -d {easy,medium,hard}/"$id"-* 2>/dev/null | head -1)
  echo "##### $d"
  grep -vE '^(from|import) |^$' "$d/solution.py" | cut -c1-140
  sed -n '/"function"\|"class"\|"design"/,$p' "$d/tests.json" | head -13 | cut -c1-140
done
