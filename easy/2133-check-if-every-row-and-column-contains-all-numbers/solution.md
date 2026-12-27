# 2133. Check if Every Row and Column Contains All Numbers

**Difficulty:** Easy · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An n x n matrix holds values from 1 to n. Decide whether every row and every column contains each of the numbers 1..n.

## Idea

A line of n cells whose values all lie in 1..n contains every number exactly when it has no duplicate (pigeonhole). So it is enough to detect a repeated value in any row or column. Row `i` and column `i` can be checked in the same loop by reading `matrix[i][j]` and `matrix[j][i]`.

## Steps

1. For each index `i`, make two boolean arrays of size n + 1 (row and column).
2. For each `j`, read `r = matrix[i][j]` and `c = matrix[j][i]`. If `r` was already seen in the row or `c` in the column, return `false`; otherwise mark them.
3. Return `true` after all lines pass.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n) for the two seen-arrays.
