# 47. Permutations II

**Difficulty:** Medium · **Tags:** Array, Backtracking, Sorting · [Problem on LeetCode](https://leetcode.com/problems/permutations-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of integers that may contain repeats, return every distinct ordering of its elements, each listed once, in any order.

## Idea

Start from the [Permutations](../0046-permutations/solution.md) backtracking with a `used` array. With repeated values, the plain version produces the same permutation several times, because swapping two equal values gives an identical result.

Fix this by agreeing on an order for equal values: after sorting, a copy of a value may be placed only if the copy just before it (same value, previous index) is already placed. So among the two `1`s in `[1, 1, 2]`, the first `1` is always placed before the second. Each distinct permutation then corresponds to exactly one path through the search, and duplicates are never generated, so no set is needed to filter them.

## Steps

1. Sort `nums` so equal values are adjacent.
2. `backtrack()` with `path` and `used`:
   - If `path` is full, record a copy.
   - For each index `i`:
     - Skip it if `used[i]`.
     - Skip it if `i > 0`, `nums[i] == nums[i - 1]` and `nums[i - 1]` is **not** used.
     - Otherwise place it, recurse, then remove it.
3. Return the recorded permutations.

## Complexity

- **Time:** O(n · n!) in the worst case (all values distinct); fewer when values repeat, since only distinct permutations are built.
- **Space:** O(n) for the recursion, `path` and `used`, plus the output.
