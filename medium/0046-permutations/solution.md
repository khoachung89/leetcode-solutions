# 46. Permutations

**Difficulty:** Medium · **Tags:** Array, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/permutations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of distinct integers, return every possible ordering of its elements, in any order.

## Idea

Fill the permutation one position at a time. For the next position, try every number that has not been placed yet, recurse to fill the remaining positions, then take the number back out (backtrack) so the next choice can be tried. A boolean `used` array records which numbers are already in the current path, so the "is it free?" check is O(1).

## Steps

1. Keep `path` (the partial permutation) and `used` (one flag per index).
2. `backtrack()`:
   - If `path` has `n` numbers, record a copy.
   - Otherwise, for each index `i` that is not used: mark it, append `nums[i]`, recurse, then pop and unmark.
3. Call `backtrack()` once and return the recorded permutations.

An alternative with no `used` array swaps `nums[k]` with each `nums[i]` for `i >= k` and recurses on position `k + 1`; both explore the same tree.

## Complexity

- **Time:** O(n · n!): there are n! permutations and each one costs O(n) to copy (the loop work per node adds only a constant factor).
- **Space:** O(n) for the recursion, `path` and `used`, plus O(n · n!) for the output.
