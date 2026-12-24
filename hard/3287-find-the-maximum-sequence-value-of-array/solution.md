# 3287. Find the Maximum Sequence Value of Array

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence of exactly `2k` elements. OR together its first `k` elements, OR together its last `k`, and XOR the two results. Return the largest value this can reach.

## Idea

Every value is below 128, so any OR is one of only 128 numbers. The first half of the subsequence lies entirely before some split point and the second half entirely after it. So for every prefix we can record *which* OR values are reachable by picking exactly `k` of its elements (a 128-entry yes/no table), and do the same for every suffix. A knapsack-style DP builds these tables: `dp[j]` is the set of ORs of `j` chosen elements so far; a new element `x` turns each `v` in `dp[j-1]` into `v | x` in `dp[j]`. Then for every split we try every reachable pair `(a, b)` and keep the largest `a ^ b`.

## Steps

1. Scan left to right with `dp[0] = {0}` and, for each element, update `dp[j]` for `j` from `min(i+1, k)` down to 1. Store a copy of `dp[k]` as `pre[i]`.
2. Do the same scan from the right to get `suf[i]`, the ORs of `k` elements chosen from `nums[i..]`.
3. For each split `i` from `k - 1` to `n - k - 1`, combine every `a` in `pre[i]` with every `b` in `suf[i + 1]` and keep the maximum `a ^ b`.

## Complexity

- **Time:** O(n · k · 128 + n · 128²).
- **Space:** O(n · 128 + k · 128).
