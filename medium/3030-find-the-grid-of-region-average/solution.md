# 3030. Find the Grid of Region Average

**Difficulty:** Medium · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-grid-of-region-average/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 3 x 3 window of a grayscale image counts as a region when every pair of side-by-side pixels inside it differs by at most `threshold`. Each region has a value: the floor of its pixel average. Every pixel becomes the floor of the average of the values of the regions that contain it, or keeps its own intensity if it lies in no region. Return the new grid.

## Idea

There are only `(m - 2) * (n - 2)` windows and each has 12 neighbouring pairs, so checking them all directly is cheap. For each valid window, add its (floored) average to a running total of each of its 9 cells and bump their counters. At the end every cell is `total // count`, or the original pixel when `count` is 0.

## Steps

1. Keep `total` and `count` grids of zeros.
2. For each top-left corner `(r, c)` of a 3 x 3 window, check the 6 vertical and 6 horizontal neighbour pairs against `threshold`.
3. If valid, compute `avg = sum // 9` and add it to `total`, plus 1 to `count`, for the window's 9 cells.
4. Build the answer cell by cell: `total // count` if `count > 0`, else the original pixel.

## Complexity

- **Time:** O(m * n) (a constant 9 cells and 12 pairs per window).
- **Space:** O(m * n) for the accumulators.
