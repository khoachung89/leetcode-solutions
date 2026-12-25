# 3932. Count K-th Roots in a Range

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/count-k-th-roots-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the integers in `[l, r]` (with `0 <= l <= r <= 10^9`) that are exact `k`-th powers of some integer.

## Idea
Every value in the range is non-negative, and each non-negative `k`-th power comes from exactly one `x >= 0` (a negative `x` gives either the same value as `|x|` or a negative one). So we count `x >= 0` with `l <= x^k <= r`, which is `f(r) - f(l - 1)` where `f(N)` counts `x >= 0` with `x^k <= N` (and `f(-1) = 0`).

`f(N)` is the integer `k`-th root of `N` plus one (for `x = 0`). Floating-point roots can be off by one, so binary search `x` instead, computing `x^k` with an early stop as soon as the product passes `N` (this keeps every product below `10^18`).

## Steps
1. `f(N)`: if `N < 0` return 0; binary search the largest `x` in `[0, max(N, 1)]` with `x^k <= N`; return `x + 1`.
2. Return `f(r) - f(l - 1)`.

## Complexity
- **Time:** O(k log r).
- **Space:** O(1).
