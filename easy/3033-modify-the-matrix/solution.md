# 3033. Modify the Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/modify-the-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the matrix with every `-1` replaced by the largest value of its column.

## Idea

Each column is independent. The column maximum is never `-1` (every column holds a non-negative value), so taking the plain maximum over the column, `-1`s included, already gives the right fill value.

## Steps

1. For each column `j`, compute its maximum.
2. Walk the column again and replace every `-1` with that maximum.
3. Return the matrix (changed in place).

## Complexity

- **Time:** O(m · n), two passes over each column.
- **Space:** O(1) extra.
