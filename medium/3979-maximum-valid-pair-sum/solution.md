# 3979. Maximum Valid Pair Sum

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-valid-pair-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two positions of the array that are at least `k` apart and maximise the sum of their values.

## Idea

Fix the right index `j`. Its partner can be any index `i ≤ j - k`, so the best partner is the maximum of the prefix `nums[0..j-k]`. As `j` moves right, that prefix grows by exactly one element (`nums[j-k]`), so a running maximum that lags `k` steps behind `j` gives every partner in O(1).

## Steps

1. `prefixMax = 0`, `best = 0`.
2. For `j` from `k` to `n - 1`: update `prefixMax` with `nums[j - k]`, then `best = max(best, prefixMax + nums[j])`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

The sum is at most 2·10^9, which still fits in a signed 32-bit integer.
