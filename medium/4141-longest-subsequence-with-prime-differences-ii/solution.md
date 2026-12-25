# 4141. Longest Subsequence With Prime Differences II

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose a subsequence in which every two neighbours differ (in absolute value) by a prime number. Return the maximum length.

## Idea

This is a longest-path DP over pairs, like the classic longest increasing subsequence: `dp[j] = 1 + max(dp[i])` over earlier `i` with `|nums[j] - nums[i]|` prime. With `n <= 1000` there are about half a million pairs, which is fine, as long as each primality test is O(1).

Every difference is at most `max - min <= 10^7`, so one sieve of Eratosthenes up to that bound answers all tests by a table lookup.

## Steps

1. Sieve primes up to `max(nums) - min(nums)`.
2. For each `j`, take the best `dp[i] + 1` over `i < j` with a prime difference (default 1).
3. Return the largest `dp[j]`.

## Complexity

- **Time:** O(n² + D log log D), where `D = max - min`.
- **Space:** O(n + D) for the DP and the sieve.
