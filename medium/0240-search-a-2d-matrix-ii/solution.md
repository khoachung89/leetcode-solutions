# 240. Search a 2D Matrix II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Divide and Conquer, Matrix · [Problem on LeetCode](https://leetcode.com/problems/search-a-2d-matrix-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid of integers is sorted ascending along every row (left to right) and every column (top to bottom). Tell whether a given value appears in it.

## Idea

Unlike problem 74, the rows do not continue each other, so the grid is not one sorted list and a single binary search does not apply. Binary-searching each row works in O(m log n), but there is a simpler linear walk.

Stand at the **top-right** corner. From there, moving left always decreases the value and moving down always increases it, so every comparison removes a whole line:

- if the value is larger than the target, everything **below** it in that column is even larger, so the column is useless: move left;
- if it is smaller, everything **left** of it in that row is even smaller, so the row is useless: move down.

Each step discards one row or one column, so at most `m + n` steps are needed. The bottom-left corner works the same way with the directions swapped; the top-left and bottom-right corners do not, because both neighbours move the value in the same direction.

## Steps

1. Set `row = 0`, `col = n - 1`.
2. While inside the grid: if `matrix[row][col]` equals the target, return true; if it is larger, `col -= 1`; otherwise `row += 1`.
3. Return false once the walk leaves the grid.

## Complexity

- **Time:** O(m + n).
- **Space:** O(1).
