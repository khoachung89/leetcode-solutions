# 2428. Maximum Sum of an Hourglass

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-an-hourglass/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An hourglass is a 3 x 3 block of a matrix without the middle-left and middle-right cells (seven cells in all). Return the largest hourglass sum over every position where the block fits in the grid.

## Idea

Each hourglass is fixed by its top-left corner, and there are only `(m - 2) * (n - 2)` corners. Every sum needs just seven cell reads, so enumerating all of them is already linear in the size of the grid. Prefix sums would also work but buy nothing here.

## Steps

1. For every top-left corner `(i, j)` with `i <= m - 3` and `j <= n - 3`:
2. Add the three cells of row `i` starting at `j`, the cell `(i + 1, j + 1)`, and the three cells of row `i + 2` starting at `j`.
3. Keep the maximum (all values are non-negative, so starting from 0 is safe).

## Complexity

- **Time:** O(m · n), seven additions per corner.
- **Space:** O(1).
