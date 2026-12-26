# 518. Coin Change II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Knapsack Problem, Complete Knapsack · [Problem on LeetCode](https://leetcode.com/problems/coin-change-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many different multisets of coins (each denomination usable any number of times) add up to a given amount. Order does not matter.

## Idea

This is the counting form of the unbounded knapsack. `dp[a]` counts the ways to make `a`. The trick is the loop order: process one denomination at a time in the **outer** loop. Then every combination is built in a fixed coin order, so `{1, 2}` and `{2, 1}` are the same path and counted once. Putting amounts in the outer loop would count orderings instead (that is a different problem, 377).

Inside, amounts go upward, so `dp[a - c]` already includes using coin `c` again, which gives unlimited copies.

## Steps

1. `dp[0] = 1` (the empty combination), everything else 0.
2. For each coin `c`, for `a` from `c` to `amount`: `dp[a] += dp[a - c]`.
3. Return `dp[amount]`.

The final answer fits in a 32-bit int, but counts for smaller amounts may not; the JS/TS/C# versions wrap like 32-bit ints, which still gives the exact final value.

## Complexity

- **Time:** O(amount × number of coins).
- **Space:** O(amount).
