# 1582. Special Positions in a Binary Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/special-positions-in-a-binary-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 matrix, count the cells holding a `1` that is the only `1` of its row and the only `1` of its column.

## Idea

Checking a cell's whole row and column each time costs O(m + n) per cell. Instead, count the ones of every row and every column once. A `1` at `(i, j)` is special exactly when `rowOnes[i] == 1` and `colOnes[j] == 1`, which is now an O(1) test.

## Steps

1. One pass over the matrix fills `rowOnes` and `colOnes`.
2. A second pass counts the cells with value `1` whose row count and column count are both `1`.

## Complexity

- **Time:** O(m · n), two passes over the matrix.
- **Space:** O(m + n) for the counts.
