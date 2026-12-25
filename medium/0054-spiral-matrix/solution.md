# 54. Spiral Matrix

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/spiral-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Read all values of an `m x n` matrix in clockwise spiral order: along the top row, down the right side, back along the bottom, up the left side, then the same again one ring further in.

## Idea

Keep four boundaries: `top`, `bottom`, `left`, `right`. They frame the part of the matrix not read yet. One lap reads the outer ring of that frame in four straight passes, then every boundary moves one step inward. Repeat until the frame is empty.

The only trap is a last ring that is a single row or a single column. There the first two passes already read everything, and the bottom and left passes would read the same cells again backwards. So those two passes run only when the frame is at least two rows tall and two columns wide.

## Steps

1. `top = 0`, `bottom = m - 1`, `left = 0`, `right = n - 1`.
2. While `top <= bottom` and `left <= right`:
   - Read row `top` from `left` to `right`.
   - Read column `right` from `top + 1` to `bottom`.
   - If `top < bottom` and `left < right`: read row `bottom` from `right - 1` down to `left`, then column `left` from `bottom - 1` up to `top + 1`.
   - Move all four boundaries one step inward.
3. Return the collected values.

## Complexity

- **Time:** O(m·n), each cell is read once.
- **Space:** O(1) extra besides the output.
