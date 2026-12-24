# 3548. Equal Sum Grid Partition II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Matrix, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/equal-sum-grid-partition-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same single horizontal or vertical cut as in part I, but now you may also leave out one cell from one of the two parts, provided the rest of that part stays connected. Decide whether the two sums can be made equal.

## Idea

For a cut, let the larger part exceed the smaller by `diff`. If `diff == 0` we are done; otherwise we need a cell worth exactly `diff` in the larger part whose removal keeps that part connected. A part is a rectangle of `h` rows and `w` columns, and its shape decides which cells may go:

- `h >= 2` and `w >= 2`: removing any single cell keeps a rectangle connected, so we only need to know whether the value `diff` occurs in the part.
- a single row or a single column: only its two end cells may go; removing a middle cell splits it in two.

For horizontal cuts sweep the rows from the top, maintaining the top sum plus two value-count maps (values in the top part and in the bottom part). Each cut is checked in O(1). Vertical cuts are horizontal cuts of the transposed grid, so the same routine runs twice.

## Steps

1. Run `horizontal(grid)` and `horizontal(transpose(grid))`; return true if either succeeds.
2. In `horizontal`, start with all values counted in the bottom map. For each cut below row `i` (`i < m - 1`), move row `i` into the top sum and top map.
3. If the sums are equal, return true. Otherwise test the larger part with `diff`: count map lookup for a part with at least 2 rows and 2 columns; only the first and last cell of a single row; only the top and bottom cell of a single column.
4. Return false when no cut works.

## Complexity

- **Time:** O(m * n), every cell is moved between maps once per direction.
- **Space:** O(m * n) for the transposed copy and the count maps. Sums need 64-bit integers.
