# 2874. Maximum Value of an Ordered Triplet II

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over all index triples `i < j < k`, maximise `(nums[i] - nums[j]) * nums[k]`; if every triple gives a negative value, return 0.

This is problem 2873 with a much larger array, so the cubic brute force no longer fits and the linear pass is required.

## Idea

Fix the last index `k`. Since `nums[k]` is positive, the best triple ending there uses the largest difference `nums[i] - nums[j]` with `i < j < k`. That largest difference, in turn, for a fixed `j` uses the largest `nums[i]` before `j`. So two running maxima are enough:

- `maxI`: the largest value seen so far,
- `maxDiff`: the largest `maxI - nums[j]` seen so far.

When we reach a new element `x`, we first let it play the role of `nums[k]`, then of `nums[j]`, then of `nums[i]`. This order guarantees the indices stay strictly increasing.

## Steps

1. Set `best = maxI = maxDiff = 0`.
2. For each `x`: `best = max(best, maxDiff * x)`, then `maxDiff = max(maxDiff, maxI - x)`, then `maxI = max(maxI, x)`.
3. Return `best` (it starts at 0, which covers the all-negative case).

The product can reach about 10^12, so use a 64-bit integer.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
