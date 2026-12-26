# 1680. Concatenation of Consecutive Binary Numbers

**Difficulty:** Medium · **Tags:** Math, Bit Manipulation, Simulation · [Problem on LeetCode](https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write the binary forms of 1, 2, ..., n one after another, read the resulting bit string as a number and return it modulo 10^9 + 7.

## Idea

Appending the bits of `i` to a number `res` is `res * 2^len(i) + i`, where `len(i)` is the bit length of `i`. That length grows by one exactly when `i` is a power of two, which `i & (i - 1) == 0` detects. Taking the modulo after every step keeps the numbers small, since shifting and adding commute with the modulo.

## Steps

1. Start with `res = 0`, `bits = 0`.
2. For `i` from 1 to `n`: if `i` is a power of two, increase `bits`.
3. Set `res = (res << bits | i) mod (10^9 + 7)`.
4. Return `res`.

In JavaScript, `res * 2^bits` stays below 2^47 (res < 2^30, bits <= 17), so plain numbers are exact.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
