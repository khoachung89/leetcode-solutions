# 1277. Count Square Submatrices with All Ones

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-square-submatrices-with-all-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a 0/1 matrix, count every square block (of any size) whose cells are all 1.

## Idea

Classify each square by its bottom-right corner. Let `dp[i][j]` be the side of the largest all-ones square ending at `(i, j)`. If that side is `k`, then the squares of sides `1, 2, ..., k` ending there are all-ones too, and no bigger one is. So `(i, j)` contributes exactly `dp[i][j]` squares, and the answer is the sum of the table.

The table is the classic largest-square recurrence: for a 1 cell, `dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`, because a `k`-square ending here needs `(k-1)`-squares ending above, to the left and diagonally up-left. Cells in the first row or column, or holding 0, get 1 or 0 directly. Only the previous row is needed.

## Steps

1. Keep `prev` (row above) and `cur` (this row), both zero-filled.
2. For every 1 cell, set `cur[j]` by the recurrence (1 in column 0) and add it to `total`.
3. Move `cur` into `prev` after each row; return `total`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for two rows.
