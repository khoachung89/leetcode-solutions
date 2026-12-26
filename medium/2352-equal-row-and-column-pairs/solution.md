# 2352. Equal Row and Column Pairs

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/equal-row-and-column-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square integer matrix, count the pairs (row `r`, column `c`) whose sequences of values are identical when both are read from start to end.

## Idea

Comparing every row with every column costs O(n³). Instead, turn every row into a hashable key (a tuple, or a string with a separator so that `[1, 11]` and `[11, 1]` stay different) and count how often each key occurs. Then every column only needs one lookup: the number of rows equal to it is the count stored under its key. Duplicate rows are handled automatically, because each of them pairs with the column.

## Steps

1. Build a map `row key -> number of rows with that key`.
2. For each column, build its key the same way and add `map[key]` (0 if absent) to the answer.

## Complexity

- **Time:** O(n²): every cell is read twice and every key costs O(n) to build and hash.
- **Space:** O(n²) for the stored row keys.
