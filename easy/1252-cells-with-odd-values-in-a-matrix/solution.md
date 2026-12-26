# 1252. Cells with Odd Values in a Matrix

**Difficulty:** Easy · **Tags:** Array, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start with an `m x n` matrix of zeros. Each pair `[r, c]` adds one to every cell of row `r` and every cell of column `c`. Count the cells that end up odd.

## Idea

Only parity matters. A cell `(i, j)` gets `rowHits[i] + colHits[j]`, which is odd exactly when one of the two counts is odd and the other even. If `R` rows and `C` columns are hit an odd number of times, the odd cells are `R * (n - C) + C * (m - R)`, with no need to build the matrix.

## Steps

1. Keep a parity flag per row and per column; flip both flags for each pair.
2. Count odd rows `R` and odd columns `C`.
3. Return `R * (n - C) + C * (m - R)`.

## Complexity

- **Time:** O(m + n + len(indices)).
- **Space:** O(m + n).
