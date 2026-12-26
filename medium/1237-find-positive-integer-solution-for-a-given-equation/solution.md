# 1237. Find Positive Integer Solution for a Given Equation

**Difficulty:** Medium · **Tags:** Math, Two Pointers, Binary Search, Interactive · [Problem on LeetCode](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden function `f(x, y)` grows strictly in each argument. Using only calls to `f`, list every pair of positive integers `x, y` (both at most 1000) with `f(x, y) = z`.

## Idea

Picture the 1000 x 1000 grid of values. Because `f` grows in both directions, every row and every column is sorted, so the grid can be searched like a sorted matrix: start at the corner `x = 1, y = 1000`. If the value is too small, no smaller `y` can help this `x`, so move `x` up. If it is too large, no larger `x` can help this `y`, so move `y` down. When it matches, record it and move both, since a fixed `x` has at most one matching `y` (and vice versa).

## Steps

1. Set `x = 1`, `y = 1000`.
2. While `x <= 1000` and `y >= 1`, compute `v = f(x, y)`.
3. If `v < z`, increase `x`; if `v > z`, decrease `y`; otherwise save `[x, y]` and do both.
4. Return the saved pairs.

## Complexity

- **Time:** O(X + Y) calls to `f` (at most 2000), since each step moves one pointer.
- **Space:** O(1) besides the answer.

The test harness supplies `CustomFunction` and builds it from LeetCode's test form `[function_id, z]`.
