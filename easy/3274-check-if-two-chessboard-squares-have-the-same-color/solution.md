# 3274. Check if Two Chessboard Squares Have the Same Color

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two squares of a standard 8 x 8 chessboard are given in algebraic notation (a letter for the column, a digit for the row). Decide whether they are the same color.

## Idea

Colors alternate along every row and every column, so a square's color depends only on whether `column + row` is even or odd. Two squares share a color exactly when those sums have the same parity.

## Steps

1. Turn each coordinate into numbers: column `letter - 'a'`, row `digit - '1'`.
2. Compute `(column + row) % 2` for both squares.
3. Return whether the two parities are equal.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
