# 279. Perfect Squares

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack · [Problem on LeetCode](https://leetcode.com/problems/perfect-squares/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a positive integer `n` as a sum of perfect squares (1, 4, 9, ...; repeats allowed) using as few terms as possible, and return that minimum count.

## Idea

Look at the last square `j²` in an optimal sum for `i`. What remains, `i - j²`, must itself be written optimally, so

`dp[i] = 1 + min(dp[i - j²])` over all `j` with `j² <= i`, with `dp[0] = 0`.

This is the complete (unbounded) knapsack: the items are the squares, each usable any number of times, and we minimise the number of items. Filling `dp` from `1` to `n` means every smaller value is ready when needed.

A BFS from `n` that subtracts squares level by level finds the same answer. There is also a number-theory shortcut (Lagrange: every number is a sum of at most four squares; Legendre tells exactly which need four), which gives an O(√n) answer, but the DP is the general technique.

## Steps

1. `dp[0] = 0`.
2. For `i = 1 .. n`: start with `dp[i] = i` (all ones), then for each `j` with `j² <= i`, take `dp[i] = min(dp[i], dp[i - j²] + 1)`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n·√n).
- **Space:** O(n).
