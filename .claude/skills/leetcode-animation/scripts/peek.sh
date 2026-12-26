#!/usr/bin/env bash
# peek.sh 1408 1413 ... : the task, its limits, the solution, how it is judged and the first test cases, short enough to read six at once
cd "$(git rev-parse --show-toplevel)" || exit 1
for a in "$@"; do
  id=$(printf %04d "$((10#$a))"); d=$(ls -d {easy,medium,hard}/"$id"-* 2>/dev/null | head -1)
  echo "##### $d"
  # The book has the task, the limits and the naive way in Vietnamese; git show also works where book/ is not checked out.
  git show "origin/main:book/problems/$id.md" 2>/dev/null | awk '/^#/ { on = /Bài toán hỏi gì|Giới hạn|Cách nghĩ/ } on && NF' | cut -c1-500 | head -30
  grep -vE '^(from|import) |^$' "$d/solution.py" | cut -c1-140
  sed -n '/"function"\|"class"\|"design"/,$p' "$d/tests.json" | head -13 | cut -c1-140
done
