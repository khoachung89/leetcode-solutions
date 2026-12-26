# 2140. Solving Questions With Brainpower

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/solving-questions-with-brainpower/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Questions come in a fixed order, each worth some points and each forcing you to pass over a number of the following questions if you answer it. Choose which ones to answer to collect the most points.

## Idea

Going left to right, the effect of a choice reaches forward, which is awkward. Going right to left it is simple: the best score from question `i` onward is either the best from `i + 1` (skip it) or its points plus the best from `i + power + 1` (solve it). Both of those are already known when we fill the table backwards.

## Steps

1. Make `dp` of length `n + 1` filled with 0; `dp[i]` is the best score using only questions `i..n-1`.
2. For `i` from `n - 1` down to 0: `take = points[i] + dp[i + power[i] + 1]` (0 if that index is past the end), `dp[i] = max(dp[i + 1], take)`.
3. Return `dp[0]`.

The total can exceed 32 bits (up to 10^5 questions of 10^5 points), so C# uses `long`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the table.
