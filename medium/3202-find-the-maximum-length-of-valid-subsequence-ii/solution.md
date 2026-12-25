# 3202. Find the Maximum Length of Valid Subsequence II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given `nums` and `k`, find the longest subsequence in which every pair of neighbours has the same sum modulo `k`.

## Idea
Work with remainders `r = x % k`. If neighbour sums are all `s` mod `k`, then once two neighbours `a, b` are fixed the next remainder must be `s - b = a`: the subsequence alternates between two remainders `a, b, a, b, ...` (possibly `a == b`). So keep `dp[prev][cur]`, the longest valid subsequence whose last two remainders are `prev` and `cur`. When a value with remainder `r` arrives, for every possible previous remainder `p` it extends the subsequence that ends `..., r, p`: `dp[p][r] = dp[r][p] + 1`. A subsequence of one value is covered because `dp[r][p]` starts at 0 (giving length 1 that then grows to 2 on the next match), and the update order is safe because the right side is read before the left side is written for the same `p`, and `dp[r][r]` reads and writes the same cell once.

## Steps
1. Make a `k x k` table of zeros.
2. For each value, `r = x % k`; for `p` in `0..k-1`, set `dp[p][r] = dp[r][p] + 1` and update the best.
3. Return the best.

## Complexity
- **Time:** O(n * k).
- **Space:** O(k^2).
