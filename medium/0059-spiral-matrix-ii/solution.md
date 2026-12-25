# 59. Spiral Matrix II

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/spiral-matrix-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an `n x n` matrix holding the numbers `1` to `n²`, placed in clockwise spiral order starting from the top-left corner.

## Idea

This is [54. Spiral Matrix](../0054-spiral-matrix/solution.md) run in reverse: instead of reading cells in spiral order, we write a counter into them in spiral order. The same four boundaries (`top`, `bottom`, `left`, `right`) frame the unfilled part. Each lap fills the outer ring in four straight passes and then shrinks the frame.

Since the matrix is square, the frame stays square. The only special case is the centre cell when `n` is odd: the frame is then one cell, the first pass fills it, and the bottom and left passes must be skipped (`top < bottom` is false).

## Steps

1. Create an `n x n` matrix of zeros; `top = left = 0`, `bottom = right = n - 1`, `value = 1`.
2. While `top <= bottom`:
   - Fill row `top` from `left` to `right`.
   - Fill column `right` from `top + 1` to `bottom`.
   - If `top < bottom`: fill row `bottom` from `right - 1` down to `left`, then column `left` from `bottom - 1` up to `top + 1`.
   - Shrink all four boundaries by one.
   Each write uses `value` and then increments it.
3. Return the matrix.

## Complexity

- **Time:** O(n²), each cell is written once.
- **Space:** O(1) extra besides the output matrix.
