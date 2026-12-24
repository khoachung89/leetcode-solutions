# 3257. Maximum Value Sum by Placing Three Rooks II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put three rooks on a grid of (possibly negative) values so that no two share a row or a column, and return the largest possible sum of the three cells they stand on.

## Idea

The three rooks are in three different rows; call them top, middle and bottom. Fix the middle row `i`. The top rook comes from rows `0..i-1`, the bottom one from rows `i+1..m-1`.

Each rook only has to avoid **two** columns (those of the other two rooks). So among the candidates for one rook, only the best three **distinct columns** can matter: if the optimal rook sits elsewhere, one of those three columns is free and at least as good. That gives three small lists:

- `rows[i]`: the three best cells of row `i` (distinct columns).
- `pre[i]`: for rows `0..i`, the best value per column, top three columns. It is built from `pre[i-1]` and `rows[i]`, since a column outside both top-threes cannot enter the new top three.
- `suf[i]`: the same for rows `i..m-1`.

For each middle row try the `3 x 3 x 3` combinations of `rows[i]`, `pre[i-1]` and `suf[i+1]` with distinct columns.

## Steps

1. For each row compute its top three `(value, column)` cells.
2. Build `pre` from top to bottom and `suf` from bottom to top by merging lists (keep the best value per column, then the best three columns).
3. For every middle row `1..m-2`, combine `rows[i]`, `pre[i-1]`, `suf[i+1]` with three distinct columns and keep the maximum sum (64-bit: it can exceed 32 bits).

## Complexity

- **Time:** O(m * n log n): picking each row's top three by sorting its columns (a linear scan would make it O(m * n)); everything else is constant work per row.
- **Space:** O(m) for the small lists.
