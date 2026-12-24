# 2742. Painting the Walls

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/painting-the-walls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` walls. A paid painter spends `time[i]` units on wall `i` and charges `cost[i]`. A free painter paints any wall in one unit at no charge, but only while the paid painter is busy. Return the least total charge to get every wall painted.

## Idea

If the paid painter takes a set `S` of walls, that painter is busy for `sum(time[i] for i in S)` units, during which the free painter can finish that many other walls. So the plan works exactly when `|S| + sum(time[S]) >= n`, i.e. when the sum of `time[i] + 1` over `S` reaches `n`. Each paid wall "covers" `time[i] + 1` walls.

That is a 0/1 knapsack: pick items of weight `time[i] + 1` and price `cost[i]`, reach total weight at least `n`, minimise the price. Since anything above `n` is as good as `n`, cap the weight at `n`: `dp[j]` = least cost to cover at least `j` walls. Iterating `j` downwards uses each wall once.

## Steps

1. `dp[0] = 0`, every other `dp[j] = infinity`.
2. For each wall `i`, for `j` from `n` down to 1: `dp[j] = min(dp[j], dp[max(0, j - time[i] - 1)] + cost[i])`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
