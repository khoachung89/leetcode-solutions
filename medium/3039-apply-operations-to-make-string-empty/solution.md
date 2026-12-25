# 3039. Apply Operations to Make String Empty

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/apply-operations-to-make-string-empty/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each round deletes the first remaining occurrence of every letter `a` through `z` that is still present. Rounds repeat until the string is empty; return the string as it was just before the final round.

## Idea

A letter occurring `f` times disappears after exactly `f` rounds, so the number of rounds is the largest frequency `F`. Just before the last round, only letters with frequency `F` are left, and each has exactly one copy: its **last** occurrence (earlier copies went first). So the answer is those letters ordered by their last index.

## Steps

1. Count each letter and record its last index.
2. Let `F` be the maximum count.
3. Collect letters with count `F`, sort them by last index, and join.

## Complexity

- **Time:** O(n) (sorting at most 26 letters).
- **Space:** O(1) beyond the answer.
