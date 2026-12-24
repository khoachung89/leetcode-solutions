# 2088. Count Fertile Pyramids in a Land

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a 0/1 grid, count every pyramid (apex on top, each lower row one cell wider on both sides) and every inverse pyramid (apex at the bottom) made only of 1-cells and at least two rows tall.

## Idea

Let `h(i, j)` be the height of the tallest pyramid with its apex at `(i, j)`. A pyramid of height `t` at `(i, j)` needs the cell itself plus pyramids of height `t - 1` at the three cells directly below it, `(i+1, j-1)`, `(i+1, j)`, `(i+1, j+1)`. So

`h(i, j) = 1 + min(h(i+1, j-1), h(i+1, j), h(i+1, j+1))` for a 1-cell, `0` for a 0-cell, and `1` on the left or right border.

Every height from 2 to `h(i, j)` is a distinct valid pyramid, so the apex contributes `h(i, j) - 1`. Inverse pyramids are the same thing on the grid flipped upside down.

## Steps

1. Process the rows from the bottom up, keeping only the previous row's heights.
2. For each 1-cell compute `h` from the three neighbours below (border cells get `1`), add `h - 1` to the total.
3. Repeat the same pass from the top down for inverse pyramids and add both totals.

## Complexity

- **Time:** O(m · n), two passes over the grid.
- **Space:** O(n) for two rows of heights.
