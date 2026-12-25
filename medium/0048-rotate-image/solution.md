# 48. Rotate Image

**Difficulty:** Medium · **Tags:** Array, Math, Matrix · [Problem on LeetCode](https://leetcode.com/problems/rotate-image/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn a square matrix a quarter turn clockwise. The change must be made inside the given matrix, without building a second matrix.

## Idea

A clockwise quarter turn sends the cell at row `i`, column `j` to row `j`, column `n - 1 - i`. That move can be split into two simple in-place steps:

1. **Transpose** (reflect across the main diagonal): `(i, j) -> (j, i)`.
2. **Reverse every row** (reflect left to right): `(j, i) -> (j, n - 1 - i)`.

Doing both gives exactly `(i, j) -> (j, n - 1 - i)`. Each step only swaps pairs of cells, so no extra matrix is needed. (For a counter-clockwise turn, reverse the rows first, or reverse the row order instead.)

## Steps

1. For every `i` and every `j > i`, swap `matrix[i][j]` with `matrix[j][i]`. Using only `j > i` swaps each pair once; swapping twice would undo it.
2. Reverse each row in place.

The alternative is to rotate four cells at a time, layer by layer from the outside in. It does the same number of moves but is easier to get wrong.

## Complexity

- **Time:** O(n²), every cell moves a constant number of times.
- **Space:** O(1) extra.
