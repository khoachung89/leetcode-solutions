# 1992. Find All Groups of Farmland

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-all-groups-of-farmland/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 0/1 grid holds farmland cells (1) that always form solid rectangles, and no two rectangles touch along a side. Report every rectangle by its top-left and bottom-right coordinates, in any order.

## Idea

Because every group is a full rectangle, there is no need for a general flood fill. A cell is the top-left corner of its rectangle exactly when it is farmland and the cells directly above and directly to its left are not. From that corner, walk down the column while it stays farmland to find the bottom row, and walk right along the row to find the right column. Every other cell of the rectangle fails the corner test, so each group is reported once.

## Steps

1. Scan every cell `(i, j)`.
2. If it is 1 and both the cell above and the cell to the left are 0 or outside the grid, it is a corner.
3. Move `r` down from `i` while `land[r + 1][j]` is 1; move `c` right from `j` while `land[i][c + 1]` is 1.
4. Record `[i, j, r, c]`.

## Complexity

- **Time:** O(m · n): the scan visits each cell once, and each walk covers one edge of a rectangle, so walks add up to at most the grid size.
- **Space:** O(1) besides the output.
