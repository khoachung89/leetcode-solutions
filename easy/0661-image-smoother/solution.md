# 661. Image Smoother

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/image-smoother/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace every cell of a grayscale image by the average (rounded down) of itself and its up-to-eight neighbours that lie inside the image.

## Idea

Each output cell needs a 3 x 3 block around it, clipped at the borders. Clamp the row range to `[max(0, i-1), min(m-1, i+1)]` and the column range likewise, then sum the cells and count them; the count is 4 in a corner, 6 on an edge and 9 inside (fewer for one-row or one-column images). Write the results into a new grid so that already smoothed values are not used for later cells.

Values are non-negative, so integer division is the floor.

## Steps

1. Create an output grid of the same size.
2. For each cell `(i, j)`, loop over the clamped row and column ranges, summing values and counting cells.
3. Store `sum / count` (integer division).
4. Return the output grid.

## Complexity

- **Time:** O(m · n), at most 9 cells per output cell.
- **Space:** O(m · n) for the output (O(1) extra).
