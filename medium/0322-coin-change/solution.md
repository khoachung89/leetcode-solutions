# 322. Coin Change

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack · [Problem on LeetCode](https://leetcode.com/problems/coin-change/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given coin values (each usable any number of times) and a target amount, return the smallest number of coins that add up to the amount, or `-1` if no combination works.

## Idea

Greedy (always take the biggest coin) fails, e.g. coins `[1, 3, 4]` and amount 6: greedy gives `4+1+1`, the best is `3+3`. Instead, note that the last coin of an optimal answer for amount `a` is some `c`, and what remains (`a - c`) must itself be paid optimally. So

`dp[a] = 1 + min(dp[a - c])` over all coins `c <= a`, with `dp[0] = 0`.

Fill `dp` from 0 up to the amount. Use `amount + 1` as "unreachable", since no answer can need more than `amount` coins.

## Steps

1. `dp = [0, INF, INF, ...]` of length `amount + 1`, where `INF = amount + 1`.
2. For each `a` from 1 to `amount`, for each coin `c <= a`: `dp[a] = min(dp[a], dp[a - c] + 1)`.
3. Return `dp[amount]`, or `-1` if it is still `INF`.

## Complexity

- **Time:** O(amount · number of coins).
- **Space:** O(amount).
