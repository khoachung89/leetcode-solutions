# 3239. Minimum Number of Flips to Make Binary Grid Palindromic I

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Flip as few cells of a 0/1 grid as possible so that either every row reads the same in both directions, or every column does.

## Idea

The two goals are independent, so compute the cost of each and take the smaller. For rows, every mirrored pair `(i, j)` and `(i, n-1-j)` that differs costs exactly one flip, and pairs never share a cell. Columns work the same way with pairs `(i, j)` and `(m-1-i, j)`.

## Steps

1. Count differing mirror pairs over all rows.
2. Count differing mirror pairs over all columns.
3. Return the smaller count.

## Complexity

- **Time:** O(m * n).
- **Space:** O(1).
