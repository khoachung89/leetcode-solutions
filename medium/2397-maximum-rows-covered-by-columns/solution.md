# 2397. Maximum Rows Covered by Columns

**Difficulty:** Medium · **Tags:** Array, Backtracking, Bit Manipulation, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-rows-covered-by-columns/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a small 0/1 matrix, choose exactly `numSelect` columns. A row counts as covered when every 1 in it lies in a chosen column (a row of all zeros is always covered). Return the largest number of covered rows any choice achieves.

## Idea

The matrix has at most 12 columns, so there are at most 2^12 = 4096 column subsets. That is small enough to try every one. Encoding each row as a bitmask of its 1-columns turns the cover test into one operation: the row is covered by the chosen mask exactly when `row & ~mask == 0`, i.e. the row has no 1 outside the mask.

## Steps

1. Convert each row into a bitmask `rows[i]`.
2. For every `mask` in `0 .. 2^n - 1` whose popcount equals `numSelect`:
   count the rows with `rows[i] & ~mask == 0`.
3. Return the largest count seen.

## Complexity

- **Time:** O(2^n · m), with n, m <= 12 that is about 50 000 checks.
- **Space:** O(m) for the row masks.
