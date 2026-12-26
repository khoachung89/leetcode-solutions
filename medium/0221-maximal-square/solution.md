# 221. Maximal Square

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximal-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a grid of `'0'` and `'1'` characters, return the area of the biggest square block made only of `'1'` cells.

## Idea

Describe each square by its bottom-right corner. If cell `(i, j)` holds a `'1'`, the largest square ending there is limited by the squares ending just above, just to the left and diagonally up-left: its side is one more than the smallest of those three. A `'0'` cell ends no square at all.

Each row only needs the previous row, so one array of length `cols + 1` is enough, plus one variable that remembers the old value of the diagonal neighbour before it is overwritten.

## Steps

1. Keep `dp` of length `cols + 1` filled with zeros (index 0 is a sentinel column) and `best = 0`.
2. For each row, set `diag = 0`. For `j = 1..cols`:
   - save `above = dp[j]` (the value from the previous row);
   - if the cell is `'1'`, set `dp[j] = min(dp[j], dp[j - 1], diag) + 1` and update `best`; otherwise `dp[j] = 0`;
   - set `diag = above` for the next column.
3. Return `best * best`.

## Complexity

- **Time:** O(rows · cols), each cell is processed once.
- **Space:** O(cols) for the rolling row.
