# 3276. Select Cells in Grid With Maximum Score

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick some cells of a small grid (at most 10 x 10, values 1..100) so that no two picked cells share a row and no two picked values are equal. Maximize the sum of the picked values.

## Idea

Two constraints: rows must be distinct and values must be distinct. There are only up to 10 rows but up to 100 values, so put the **rows in a bitmask** and **iterate over the values**. Each distinct value is used at most once, and when used it occupies one row that contains it. Process values one at a time with `dp[mask]` = best sum where the rows in `mask` are taken. For value `v` with row set `R(v)`, either skip it, or take it in a free row `r` of `R(v)`: `dp'[mask | r] = max(dp'[mask | r], dp[mask] + v)`.

Iterating values "outside" the mask means each value is decided once, which enforces distinct values for free; the mask enforces distinct rows.

## Steps

1. Build `R(v)`: the bitmask of rows containing value `v`.
2. `dp[0] = 0`, every other mask unreachable.
3. For each distinct value `v`: copy `dp`, then for every reachable mask and every row bit in `R(v) & ~mask`, relax `mask | bit` with `dp[mask] + v`.
4. Return the maximum over all masks.

## Complexity

- **Time:** O(V · 2^m · m), with V distinct values and m rows: about 10^6 steps.
- **Space:** O(2^m).
