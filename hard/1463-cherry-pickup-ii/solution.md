# 1463. Cherry Pickup II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/cherry-pickup-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two robots start in the top-left and top-right corners of a grid of cherry counts and each moves one row down per step, shifting at most one column left or right. Each cell's cherries are collected once even if both robots stand on it. Return the largest total they can gather by the bottom row.

## Idea

Both robots are always on the same row, so the whole state after row `r` is just the pair of columns `(a, b)`. From each pair there are 3 x 3 moves to the next row. Keeping, for every pair, the best total that reaches it turns the problem into a small DP that sweeps the grid row by row. A cell shared by both robots is counted once.

## Steps

1. `dp[a][b]` holds the best total with robot 1 at column `a` and robot 2 at column `b`; start with only `dp[0][cols-1]` reachable.
2. For each next row, for each pair `(a, b)`, take the best reachable predecessor among the nine pairs `(a±1|a, b±1|b)`.
3. Add `grid[r][a]`, plus `grid[r][b]` when `a != b`.
4. After the last row, return the largest value in `dp`.

## Complexity

- **Time:** O(rows · cols² · 9).
- **Space:** O(cols²) with two rolling layers.
