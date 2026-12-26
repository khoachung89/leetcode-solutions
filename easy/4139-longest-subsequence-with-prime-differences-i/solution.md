# 4139. Longest Subsequence With Prime Differences I

**Difficulty:** Easy · **Tags:** Array, Math, Dynamic Programming, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick indices in increasing order so that every gap between consecutive picked indices is a prime number. Return the largest possible number of picked indices.

## Idea

The values never matter, only the positions. Let `dp[j]` be the longest valid choice that ends at index `j`. Its previous index `i` must satisfy "`j - i` is prime", so `dp[j] = 1 + max(dp[i])` over those `i`, or `1` if there is none. With at most 100 elements, the O(n²) double loop is tiny. Primality of the gaps (all below `n`) is precomputed once.

## Steps

1. Mark which numbers below `n` are prime.
2. For each `j`, set `dp[j] = 1`, then for each `i < j` with a prime gap, try `dp[i] + 1`.
3. Return the maximum `dp[j]`.

## Complexity

- **Time:** O(n²).
- **Space:** O(n).
