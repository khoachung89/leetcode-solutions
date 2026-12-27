# 1812. Determine Color of a Chessboard Square

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/determine-color-of-a-chessboard-square/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a square in chess notation (a letter `a`-`h` and a digit `1`-`8`), say whether it is a white square.

## Idea

Colours alternate along both rows and columns, so a square's colour depends only on the parity of `file + rank`. With both counted from 0, `a1` has sum 0 and is dark; an odd sum means white.

## Steps

1. `file = letter - 'a'`, `rank = digit - '1'`.
2. Return whether `file + rank` is odd.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
