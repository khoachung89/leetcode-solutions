# 2661. First Completely Painted Row or Column

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/first-completely-painted-row-or-column/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cells of an `m x n` matrix holding `1..m*n` are painted in the order given by `arr`. Return the first index of `arr` after which some whole row or whole column is painted.

## Idea

Searching the matrix for each value would be slow. Instead precompute where each value lives, then keep one counter per row and per column. Painting a cell bumps its row and column counters; a row is complete when its counter reaches `n`, a column when its counter reaches `m`.

## Steps

1. Build `rowOf[v]` and `colOf[v]` from the matrix.
2. Walk `arr`; for value `v`, increment `rowCnt[rowOf[v]]` and `colCnt[colOf[v]]`.
3. Return the first index where a row counter hits `n` or a column counter hits `m`.

## Complexity

- **Time:** O(m * n).
- **Space:** O(m * n) for the position arrays.
