# 1931. Painting a Grid With Three Different Colors

**Difficulty:** Hard · **Tags:** Dynamic Programming, Graph Coloring · [Problem on LeetCode](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to paint an `m x n` grid (`m` at most 5, `n` up to 1000) with three colours so that no two cells sharing a side have the same colour. The count is taken modulo 10^9 + 7.

## Idea

The short side is tiny, so treat each column of `m` cells as one "super-cell". A column on its own is valid when its vertical neighbours differ: there are `3 * 2^(m-1)` such columns, at most 48. Two columns can be adjacent when they differ in every row. Build this compatibility graph once (at most 48 * 48 pairs).

Then the grid is a walk of length `n` in that graph: `ways[j]` after column `t + 1` is the sum of `ways[i]` over compatible `i`. Starting from 1 for every column state, `n - 1` transitions give the answer as the sum of the final vector.

## Steps

1. Enumerate the valid columns by backtracking (each cell differs from the one above).
2. For each pair of columns, mark them compatible if no row has the same colour in both.
3. Set `ways[i] = 1` for every column; repeat `n - 1` times: `new[j] = sum(ways[i])` over compatible `i`, modulo 10^9 + 7.
4. Return the sum of `ways`.

## Complexity

- **Time:** O(n * K^2) with `K = 3 * 2^(m-1) <= 48`, about 2.3 * 10^6 steps.
- **Space:** O(K^2) for the compatibility lists.
