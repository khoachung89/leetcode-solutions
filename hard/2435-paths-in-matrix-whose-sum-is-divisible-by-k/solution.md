# 2435. Paths in Matrix Whose Sum Is Divisible by K

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/paths-in-matrix-whose-sum-is-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Walk from the top-left to the bottom-right cell of a grid, moving only right or down. Count the paths whose cell values add up to a multiple of `k`, modulo 10^9 + 7.

## Idea

The usual grid-path count `dp[i][j] = dp[i - 1][j] + dp[i][j - 1]` forgets the sum, and the sum can be huge. But divisibility only depends on the sum modulo `k`, and `k` is small (at most 50). So add the remainder as a third coordinate: `dp[i][j][r]` is the number of paths to `(i, j)` whose sum is `r` modulo `k`. Stepping onto a cell with value `v` sends remainder `r` to `(r + v) % k`. Only the previous row is needed, so the table is kept one row at a time.

## Steps

1. The start cell has one path with remainder `grid[0][0] % k`.
2. For every other cell `(i, j)` with `v = grid[i][j] % k`, for each `r`: add `dp[i - 1][j][r] + dp[i][j - 1][r]` (when those cells exist) into `dp[i][j][(r + v) % k]`, modulo 10^9 + 7.
3. Keep only the previous row and the current row.
4. Return `dp[m - 1][n - 1][0]`.

## Complexity

- **Time:** O(m · n · k).
- **Space:** O(n · k) for two rows.
