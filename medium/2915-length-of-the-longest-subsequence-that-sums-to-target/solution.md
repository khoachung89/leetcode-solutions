# 2915. Length of the Longest Subsequence That Sums to Target

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose some elements of the array (each at most once, order does not matter for the sum) whose total is exactly `target`, using as many elements as possible. Return that count, or `-1` if no choice reaches the target.

## Idea

This is a 0/1 knapsack where the "value" of every item is 1. Let `dp[s]` be the largest number of elements with sum exactly `s` among the items seen so far, or `-1` if `s` cannot be reached. Adding an item `x` allows `dp[s] = max(dp[s], dp[s - x] + 1)`. Walking `s` downwards makes sure the item is used at most once, because `dp[s - x]` still holds the value from before `x` was added.

## Steps

1. `dp = [-1] * (target + 1)`, `dp[0] = 0`.
2. For each `x`, for `s` from `target` down to `x`: if `dp[s - x] != -1`, set `dp[s] = max(dp[s], dp[s - x] + 1)`.
3. Return `dp[target]`.

## Complexity

- **Time:** O(n * target).
- **Space:** O(target).
