# 3127. Make a Square with the Same Color

**Difficulty:** Easy · **Tags:** Array, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/make-a-square-with-the-same-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a 3 x 3 board of black and white cells, decide whether recolouring at most one cell can leave some 2 x 2 block in a single colour.

## Idea

There are only four 2 x 2 blocks. A block can be made uniform with at most one change unless it is split 2 to 2: with 0, 1, 3 or 4 black cells one change (or none) is enough.

## Steps

1. For each of the four top-left corners `(i, j)` with `i, j` in `{0, 1}`, count the black cells of the block.
2. If any count is not 2, return `true`.
3. Otherwise return `false`.

## Complexity

- **Time:** O(1), four blocks of four cells.
- **Space:** O(1).
