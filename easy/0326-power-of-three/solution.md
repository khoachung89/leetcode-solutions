# 326. Power of Three

**Difficulty:** Easy · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/power-of-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a 32-bit signed integer equals `3^x` for some non-negative integer `x`.

## Idea

The simple way divides by 3 while the number is divisible and checks that 1 is left, in O(log n).

Without a loop: the largest power of three that fits in a 32-bit signed int is `3^19 = 1162261467`. Because 3 is prime, the only positive divisors of `3^19` are `3^0, 3^1, ..., 3^19`. So a positive `n` is a power of three exactly when it divides `1162261467`. (This trick only works for primes: for 4 or 6 it would accept wrong numbers.)

## Steps

1. If `n <= 0`, return false.
2. Return whether `1162261467 % n == 0`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
