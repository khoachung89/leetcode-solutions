# 3251. Find the Count of Monotonic Pairs II

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Combinatorics, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same count as the previous problem, but with values up to 1000, so we look for a formula.

## Idea

From the DP of the first version, `arr1` must rise by at least `d_i = max(0, nums[i] - nums[i-1])` at step `i`. Subtract those forced rises: `b_i = arr1[i] - (d_1 + ... + d_i)` is any non-decreasing sequence starting at 0 or more, and the upper bounds `nums[i] - (d_1 + ... + d_i)` never increase, so only the last one matters. With `m = nums[n-1] - sum(d)`, the answer is the number of non-decreasing sequences of length `n` with values in `[0, m]`, which is `C(m + n, n)` (stars and bars), or 0 when `m < 0`.

## Steps

1. Compute `m = nums[n-1] - sum of max(0, nums[i] - nums[i-1])`.
2. If `m < 0` return 0.
3. Return `C(m + n, n)` modulo `10^9 + 7`, using a modular inverse of `n!`.

JavaScript and TypeScript multiply modulo `10^9 + 7` in two 16-bit halves so that no product exceeds 2^53.

## Complexity

- **Time:** O(n + log MOD).
- **Space:** O(1).
