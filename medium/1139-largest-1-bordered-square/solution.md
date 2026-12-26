# 1139. Largest 1-Bordered Square

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/largest-1-bordered-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 grid, find the largest square whose four edges consist only of 1s (the inside does not matter) and return how many cells it covers, or 0 if the grid has no 1.

## Idea

Checking an edge cell by cell is what makes brute force slow. Precompute, for every cell, how many consecutive 1s end there going **left** and going **up**. Then a square of side `k` with bottom-right corner `(i, j)` is valid exactly when:

- `left[i][j] >= k` (bottom edge) and `up[i][j] >= k` (right edge),
- `up[i][j-k+1] >= k` (left edge, read at the bottom-left corner),
- `left[i-k+1][j] >= k` (top edge, read at the top-right corner).

Each check is O(1), so we only pay for trying the sizes. Trying sizes from large to small and stopping at the current best keeps the work low.

## Steps

1. Build `left` and `up` with one padded row and column of zeros, filled row by row.
2. For each cell holding 1, let `k` start at `min(left, up)` and go down while `k > best`; the first `k` whose top and left edges pass becomes the new `best`.
3. Return `best * best`.

## Complexity

- **Time:** O(m · n · min(m, n)) in the worst case.
- **Space:** O(m · n) for the two run tables.
