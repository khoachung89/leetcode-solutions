# 3473. Sum of K Subarrays With Length at Least M

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick exactly `k` non-overlapping subarrays, each at least `m` long, so that the total of their elements is as large as possible.

## Idea

Let `dp[t][i]` be the best total using `t` subarrays inside the first `i` elements. Either element `i-1` is not used (`dp[t][i-1]`), or the last subarray is `nums[j..i-1]` with `j <= i - m`, giving `dp[t-1][j] + pre[i] - pre[j]`. The inner maximum over `j` only grows as `i` moves right, so keep a running `best = max(dp[t-1][j] - pre[j])` for `j <= i - m` and the transition is O(1).

## Steps

1. Build prefix sums `pre`.
2. Start with `dp[0][i] = 0` for all `i`.
3. For each layer `t = 1..k`: sweep `i = 1..n`; when `i >= m` fold `dp[t-1][i-m] - pre[i-m]` into `best` (skip unreachable states); set `dp[t][i] = max(dp[t][i-1], best + pre[i])`.
4. Return `dp[k][n]`. Unreachable states are minus infinity.

## Complexity

- **Time:** O(k · n).
- **Space:** O(n) with two layers.
