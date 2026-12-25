# 2312. Selling Pieces of Wood

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/selling-pieces-of-wood/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rectangular board of height `m` and width `n` can be cut, any number of times, by straight cuts that run across the whole current piece, either horizontally or vertically. Some piece shapes have a price (shapes cannot be rotated). Return the largest total you can earn by selling the pieces.

## Idea

Any cut splits a piece into two smaller rectangles that are then handled on their own, so the best value of an `h x w` piece depends only on its shape. Let `best[h][w]` be that value: either sell it whole (its price, or 0), or make one first cut somewhere and add the best values of the two halves. Every half is strictly smaller, so filling the table by increasing `h` and `w` gives all the answers we need. A cut at `k` and a cut at `w - k` give the same two pieces, so only cuts up to the middle need to be tried.

## Steps

1. `best[h][w]` = price of shape `h x w` if listed, else 0.
2. For `h` from 1 to `m`, `w` from 1 to `n`:
   - try every vertical cut `k` in `1..w/2`: `best[h][k] + best[h][w-k]`;
   - try every horizontal cut `k` in `1..h/2`: `best[k][w] + best[h-k][w]`;
   - keep the maximum.
3. Return `best[m][n]`.

## Complexity

- **Time:** O(m * n * (m + n)), each cell tries every cut position.
- **Space:** O(m * n) for the table.
