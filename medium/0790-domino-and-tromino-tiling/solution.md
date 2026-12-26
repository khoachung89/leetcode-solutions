# 790. Domino and Tromino Tiling

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/domino-and-tromino-tiling/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to cover a 2 x n board with 2 x 1 dominoes and L-shaped trominoes (both may be rotated), modulo 10^9 + 7.

## Idea

Track two kinds of partial boards: `f(i)`, the board fully covered up to column `i`, and `g(i)`, covered up to column `i` with one extra cell sticking out in column `i + 1` (top or bottom, the two cases are symmetric). Looking at how the rightmost pieces finish a full board:

- `f(i) = f(i-1) + f(i-2) + 2 g(i-2)`: a vertical domino, two horizontal dominoes, or a tromino that fills a jagged edge (two mirror images).
- `g(i) = g(i-1) + f(i-1)`: extend the jagged edge with a horizontal domino, or start it with a tromino.

Eliminating `g` gives the single recurrence `f(n) = 2 f(n-1) + f(n-3)` with `f(0) = 1`, `f(1) = 1`, `f(2) = 2`, which needs only three rolling values.

## Steps

1. Return 1, 1, 2 for n = 0, 1, 2.
2. Keep `a, b, c = f(i-3), f(i-2), f(i-1)` and for `i = 3..n` compute `f(i) = (2c + a) mod M`, then shift.
3. Return the last value.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
