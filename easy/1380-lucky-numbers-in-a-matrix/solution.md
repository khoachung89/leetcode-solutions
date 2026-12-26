# 1380. Lucky Numbers in a Matrix

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/lucky-numbers-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a matrix of distinct numbers, return every value that is the smallest in its row and at the same time the largest in its column, in any order.

## Idea

Compute all row minima and all column maxima separately. Since the values are distinct, a value that appears in both sets is a row minimum and a column maximum of the same cell, so it is lucky. (In fact at most one lucky number can exist, but the set intersection does not need that fact.)

## Steps

1. Put the minimum of every row into a set.
2. For every column compute its maximum.
3. Keep the column maxima that are also in the set of row minima.

## Complexity

- **Time:** O(m · n), each cell is read a constant number of times.
- **Space:** O(m + n) for the minima and maxima.
