# 3290. Maximum Multiplication Score

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-multiplication-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array `a` of four numbers and a longer array `b`, choose four indexes of `b` in increasing order and pair them with `a[0]..a[3]` in order. Maximise the sum of the four products.

## Idea

This is a "pick an increasing set of indexes" problem with only four picks, so keep one state per number of picks made: `dp[j]` is the best score after matching `a[0..j-1]` with indexes chosen so far. Each element `x` of `b` can become the `j`-th pick: `dp[j] = max(dp[j], dp[j-1] + a[j-1] * x)`. Updating `j` from 4 down to 1 makes sure `x` is used at most once, exactly like the 0/1 knapsack trick. Values may be negative, so unreachable states start at minus infinity, and the sum needs 64 bits.

## Steps

1. Set `dp = [0, -inf, -inf, -inf, -inf]`.
2. For each `x` in `b`, for `j = 4..1`: `dp[j] = max(dp[j], dp[j-1] + a[j-1] * x)`.
3. Return `dp[4]`.

## Complexity

- **Time:** O(m) for `m = len(b)` (four updates per element).
- **Space:** O(1).
