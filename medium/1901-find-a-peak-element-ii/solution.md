# 1901. Find a Peak Element II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-a-peak-element-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid where no two side-by-side cells hold the same value, return the position of any cell that is larger than all of its up, down, left and right neighbours (cells off the grid count as smaller than everything). The answer has to beat a full scan: aim for about `O(m log n)` or `O(n log m)`.

## Idea

Binary search over the rows. Take the middle row and its largest value, at column `j`. That cell already beats its left and right neighbours. Compare it with the cell just below:

- if the cell below is larger, climbing from there can only go up in value, and the climb can never come back up into the middle row (every cell of that row is at most its maximum, which is smaller). So a peak exists in the rows below;
- otherwise the middle cell beats the one below, and a peak exists in the rows from the top of the range down to the middle row.

The invariant is that the largest value in the remaining band of rows is bigger than anything just outside the band. When one row is left, its maximum is a peak.

## Steps

1. Set `lo = 0`, `hi = rows - 1`.
2. While `lo < hi`: let `mid = (lo + hi) / 2` and `j` the column of the maximum of row `mid`. If `mat[mid][j] < mat[mid + 1][j]`, set `lo = mid + 1`; else set `hi = mid`.
3. Return `[lo, column of the maximum of row lo]`.

## Complexity

- **Time:** O(n log m) for `m` rows and `n` columns: `log m` rounds, each scanning one row.
- **Space:** O(1).

## Tests

Several cells can be peaks, so the tests use the `peakCell` validator, which checks that the returned cell beats each of its neighbours. The extra cases cover a 1 x 1 grid, a single row, a single column, a strictly increasing grid (peak in a corner) and a checkerboard with many peaks.
