# 3345. Smallest Divisible Digit Product I

**Difficulty:** Easy · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/smallest-divisible-digit-product-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from `n`, find the smallest number not below `n` whose product of digits is a multiple of `t` (with `n <= 100`, `t <= 10`).

## Idea

The answer is always close: among any ten consecutive numbers one ends in 0, and a digit product of 0 is divisible by everything. So simply test `n, n + 1, ...` until one works.

## Steps

1. For `x = n, n + 1, ...` compute the product of the digits of `x`.
2. Return the first `x` whose product is divisible by `t`.

## Complexity

- **Time:** O(10 · log n), at most ten candidates with a few digits each.
- **Space:** O(1).
