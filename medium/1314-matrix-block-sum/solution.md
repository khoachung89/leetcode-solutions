# 1314. Matrix Block Sum

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/matrix-block-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every cell of a grid, report the total of all values in the square window that reaches `k` rows and `k` columns in each direction from that cell, cut off at the grid's edges.

## Idea

Each answer is the sum of an axis-aligned rectangle. With a 2D prefix-sum table, any rectangle sum comes from four lookups, so every cell costs O(1) no matter how large `k` is. The only care needed is clamping the rectangle to the grid.

## Steps

1. Build `pre` of size `(m + 1) x (n + 1)` where `pre[i][j]` is the sum of the top-left `i x j` block: `pre[i+1][j+1] = mat[i][j] + pre[i][j+1] + pre[i+1][j] - pre[i][j]`.
2. For cell `(i, j)` take rows `r1 = max(0, i - k)` to `r2 = min(m, i + k + 1)` (exclusive) and columns `c1`, `c2` the same way.
3. The block sum is `pre[r2][c2] - pre[r1][c2] - pre[r2][c1] + pre[r1][c1]` (inclusion-exclusion).

## Complexity

- **Time:** O(m * n), one pass to build the table and one to answer.
- **Space:** O(m * n) for the prefix table (plus the output).
