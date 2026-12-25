# 90. Subsets II

**Difficulty:** Medium · **Tags:** Array, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/subsets-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an integer array that may hold repeated values, list every possible subset (the power set). Two subsets with the same values in any order count as the same, so each must appear only once. The order of the output does not matter.

## Idea

Without duplicates, a backtracking tree where each level picks "the next element to add, to the right of the last one" produces every subset exactly once. Duplicates break this: for `[1, 2, 2]`, choosing the first `2` or the second `2` as the next element leads to identical subsets.

Sort the array so equal values sit together. Then, at one level of the tree (one loop in one call), only the **first** copy of a value may be chosen; later copies at that same level are skipped. A deeper level may still pick the next copy, which is how `[2, 2]` is formed. In short: copies are always taken left to right, and a subset can only be built along one path.

## Steps

1. Sort `nums`.
2. `backtrack(start)`:
   - Record a copy of the current `path` (each node of the tree is a subset, including the empty one).
   - For `i` from `start` to the end: if `i > start` and `nums[i] == nums[i - 1]`, skip it. Otherwise push `nums[i]`, call `backtrack(i + 1)`, pop.
3. Call `backtrack(0)` and return the collected subsets.

## Complexity

- **Time:** O(n · 2^n) in the worst case (all values distinct): up to `2^n` subsets, each copied in O(n).
- **Space:** O(n) for the recursion and the current path, besides the output.
