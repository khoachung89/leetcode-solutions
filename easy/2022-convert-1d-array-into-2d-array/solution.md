# 2022. Convert 1D Array Into 2D Array

**Difficulty:** Easy · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/convert-1d-array-into-2d-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reshape a flat list into a grid with `m` rows and `n` columns, filling it row by row in the original order. If the list does not hold exactly `m * n` values, return an empty grid.

## Idea

A row-major grid and a flat list are the same data: cell `(r, c)` sits at flat index `r * n + c`. So the only real question is whether the sizes match; after that, row `r` is just the slice `[r * n, (r + 1) * n)`.

## Steps

1. If `m * n` differs from the length of `original`, return `[]`.
2. For each `r` in `0..m-1`, take the slice of `n` values starting at `r * n` as row `r`.
3. Return the rows.

## Complexity

- **Time:** O(m * n) to copy the values (O(1) when the sizes do not match).
- **Space:** O(m * n) for the result.
