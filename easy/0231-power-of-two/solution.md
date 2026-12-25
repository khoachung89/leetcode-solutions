# 231. Power of Two

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation, Recursion · [Problem on LeetCode](https://leetcode.com/problems/power-of-two/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a 32-bit signed integer equals 2 raised to some non-negative whole exponent.

## Idea

In binary, a positive power of two is a single `1` followed by zeros. Subtracting one turns that `1` into `0` and every zero below it into `1`, so `n` and `n - 1` share no set bits: `n & (n - 1) == 0`. For any other positive number at least one higher bit survives the AND. Zero and negative numbers are never powers of two, so they are rejected first (this also keeps the most negative int, whose only set bit is the sign bit, from passing).

## Steps

1. If `n <= 0`, return false.
2. Return whether `n & (n - 1)` is zero.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
