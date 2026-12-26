# 1476. Subrectangle Queries

**Difficulty:** Medium · **Tags:** Array, Design, Matrix · [Problem on LeetCode](https://leetcode.com/problems/subrectangle-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class around a grid of integers that supports two operations: overwrite every cell of an axis-aligned sub-rectangle with one value, and read the current value of a single cell.

## Idea

Painting the rectangle cell by cell costs up to rows x cols per update. Instead, keep the original grid untouched and record each update as a tuple. A cell's current value is the value of the **most recent** update whose rectangle contains it, or the original value if no update covers it. So a read scans the log from newest to oldest and stops at the first hit. With at most a few hundred operations this is cheaper than painting, and updates become O(1).

## Steps

1. Store the original grid and an empty list `updates`.
2. `updateSubrectangle`: append `(row1, col1, row2, col2, newValue)`.
3. `getValue(row, col)`: walk `updates` backwards; return the value of the first rectangle with `row1 <= row <= row2` and `col1 <= col <= col2`.
4. If none matches, return the original `rectangle[row][col]`.

## Complexity

- **Time:** O(1) per update, O(u) per read where u is the number of updates so far.
- **Space:** O(u) for the log (the grid itself is given).

Painting the cells directly (O(rows x cols) per update, O(1) per read) is equally valid; the log wins when updates are large and reads are few.
