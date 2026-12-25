# 3393. Count Paths With the Given XOR Value

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-paths-with-the-given-xor-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk from the top-left to the bottom-right cell of a grid, moving only right or down. Count the walks whose XOR of all visited cell values equals `k`, modulo 10^9 + 7. Every cell value and `k` are below 16.

## Idea

The usual "count monotone paths" DP keeps one number per cell. Here the paths into a cell differ by their running XOR, but since all values are below 16, the XOR of any path is also below 16. So keep 16 counters per cell: `dp[i][j][x]` = number of paths to `(i, j)` whose XOR (including the cell itself) is `x`.

A path into `(i, j)` comes from above or from the left with some XOR `x`, and becomes `x ^ grid[i][j]`. Only the previous row is needed, so one row of 16-entry arrays suffices.

## Steps

1. `dp` at the start cell: `1` at index `grid[0][0]`.
2. For every other cell, for each `x` in `0..15`, add the counts from above and from the left into index `x ^ grid[i][j]`, modulo 10^9 + 7.
3. Return the bottom-right cell's count at index `k`.

## Complexity

- **Time:** O(m · n · 16).
- **Space:** O(n · 16).
