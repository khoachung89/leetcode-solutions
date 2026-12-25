# 832. Flipping an Image

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Bit Manipulation, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/flipping-an-image/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a square grid of 0s and 1s, mirror every row left to right and then turn every 0 into 1 and every 1 into 0. Return the resulting grid.

## Idea

Both steps act on each row on its own, and they can be done in one pass. Two pointers walk in from both ends of a row; the cells they point to trade places, and each is inverted with `x ^ 1` on the way. When the row has odd length the pointers meet on the middle cell, which stays in place and is inverted exactly once.

## Steps

1. For each row set `lo = 0`, `hi = len - 1`.
2. While `lo <= hi`: put `row[hi] ^ 1` into `row[lo]` and the old `row[lo] ^ 1` into `row[hi]`; move both pointers inward.
3. Return the grid (changed in place).

## Complexity

- **Time:** O(n^2), each cell is touched once.
- **Space:** O(1) extra.
