# 3041. Maximize Consecutive Elements in an Array After Modification

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each element may be raised by at most 1. Afterwards pick elements whose values, once sorted, form a run of consecutive integers (`v, v+1, v+2, ...`). Return the longest such run.

## Idea

Each element becomes either `x` or `x + 1`. Process elements in sorted order and keep `dp[v]` = length of the longest run of distinct consecutive values ending at `v` that can be built from the elements seen so far. An element `x` can extend a run ending at `x` into one ending at `x + 1`, or a run ending at `x - 1` into one ending at `x`. Sorting matters: every element that could contribute a smaller value has already been processed. The order of the two updates matters too: compute `dp[x + 1]` from the old `dp[x]` before `dp[x]` is improved by this same element, otherwise one element would be used twice.

## Steps

1. Sort `nums`.
2. For each `x`: `dp[x+1] = max(dp[x+1], dp[x] + 1)`, then `dp[x] = max(dp[x], dp[x-1] + 1)` (missing keys are 0).
3. Track the largest value written; return it.

## Complexity

- **Time:** O(n log n) for sorting, O(n) for the DP.
- **Space:** O(n) for the map.
