# 3623. Count Number of Trapezoids I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-trapezoids-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count, modulo 10^9 + 7, the ways to pick four points that form a trapezoid with two horizontal sides, that is, two points on one horizontal line and two on another.

## Idea

A horizontal trapezoid is exactly a pair of points on one row (y value) and a pair on a different row. If row `i` holds `c_i` points it offers `s_i = c_i (c_i - 1) / 2` horizontal segments, and the answer is the sum of `s_i * s_j` over pairs of distinct rows. Summing over all pairs naively is quadratic in the number of rows; instead keep a running total of the `s` values seen so far and add `s_i * total` for each new row.

## Steps

1. Count points per y value.
2. For each row compute `s = c (c - 1) / 2 mod p`.
3. Add `s * prefix` to the answer, then add `s` to `prefix`.
4. Return the answer modulo 10^9 + 7.

## Complexity

- **Time:** O(n).
- **Space:** O(number of distinct rows).
