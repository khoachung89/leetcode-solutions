# 2373. Largest Local Values in a Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/largest-local-values-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For an `n x n` grid, build the `(n - 2) x (n - 2)` grid whose cell `(i, j)` holds the maximum of the 3 x 3 block whose top-left corner is `(i, j)` in the original.

## Idea

Each output cell looks at exactly 9 input cells, so computing every block directly costs only 9 steps per cell. With `n` at most 100 this is far below any limit, and no sliding-window structure is needed. (For large windows one would first take row-wise maxima over 3 columns, then column-wise maxima over 3 rows, which reuses work.)

## Steps

1. For every top-left corner `(i, j)` with `i, j` in `0 .. n - 3`:
2. take the maximum of `grid[r][c]` for `r` in `i .. i+2` and `c` in `j .. j+2`;
3. store it in `res[i][j]`.

## Complexity

- **Time:** O(9 · (n - 2)^2) = O(n^2).
- **Space:** O(n^2) for the result.
