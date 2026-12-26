# 1605. Find Valid Matrix Given Row and Column Sums

**Difficulty:** Medium · **Tags:** Array, Greedy, Matrix, Flow Network · [Problem on LeetCode](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the required sum of every row and of every column (the two lists have equal totals), build any matrix of non-negative integers with exactly those sums. Any valid matrix is accepted.

## Idea

Put into cell `(i, j)` the largest amount it can take: `min(r[i], c[j])`, where `r` and `c` are the sums still missing. After that, at least one of the two hits zero. If row `i` is done, every later cell of that row must be 0, so move down to row `i + 1`; otherwise column `j` is done, so move right to column `j + 1`.

This never gets stuck: the remaining row sums and the remaining column sums always have the same total (each cell subtracts the same amount from both), so when one side runs out the other has nothing left either. The walk goes from the top-left corner to the bottom-right, one step down or right each time, so it touches at most `rows + cols - 1` cells; this is the "northwest corner rule" from transportation problems. Every value placed is a minimum of non-negative numbers, so it is non-negative.

## Steps

1. Copy the sums into `r` and `c`; start with an all-zero matrix and `i = j = 0`.
2. While `i < rows` and `j < cols`: set `v = min(r[i], c[j])`, write it to `(i, j)`, subtract it from `r[i]` and `c[j]`.
3. If `r[i] == 0`, advance `i`; otherwise advance `j`.
4. Return the matrix.

## Complexity

- **Time:** O(rows · cols) to create the matrix; the greedy walk itself is O(rows + cols).
- **Space:** O(rows · cols) for the answer, O(rows + cols) extra.
