# 3578. Count Partitions With Max-Min Difference at Most K

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/count-partitions-with-max-min-difference-at-most-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to cut an array into contiguous non-empty pieces so that in every piece the largest and smallest values differ by at most `k`. Return the count modulo 1e9+7.

## Idea

Let `dp[i]` be the number of valid ways to cut the first `i` elements. The last piece is `nums[j..i-1]`, so `dp[i]` is the sum of `dp[j]` over all `j` for which that piece is valid. A piece that is valid stays valid when it shrinks, so the valid `j` form a range `[left, i - 1]`, and `left` only moves forward as `i` grows: a sliding window. Two monotonic deques give the window's max and min, and a prefix sum of `dp` turns the range sum into one subtraction.

## Steps

1. `dp[0] = 1`, `pre[1] = 1` (`pre[i]` = `dp[0] + ... + dp[i-1]`).
2. For each index `i`, push it onto a decreasing deque (max) and an increasing deque (min).
3. While `max - min > k`, advance `left` and drop deque fronts that fall before `left`.
4. `dp[i + 1] = pre[i + 1] - pre[left]` (mod), then `pre[i + 2] = pre[i + 1] + dp[i + 1]`.
5. Return `dp[n]`.

## Complexity

- **Time:** O(n), each index enters and leaves each deque once.
- **Space:** O(n).
