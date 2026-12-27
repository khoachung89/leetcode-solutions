# 2269. Find the K-Beauty of a Number

**Difficulty:** Easy · **Tags:** Math, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-the-k-beauty-of-a-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take every block of `k` consecutive digits of `num` (read as an integer, leading zeros allowed) and count how many of those blocks are non-zero divisors of `num`.

## Idea

Write `num` in decimal and slide a window of width `k` across it. Each window position gives one candidate; skip it if it is zero (division by zero), otherwise test divisibility. A number has at most 10 digits, so parsing each window directly is already trivial in cost.

## Steps

1. `s = str(num)`, `count = 0`.
2. For each start `i` from 0 to `len(s) - k`: parse `s[i:i+k]` as `part`.
3. If `part != 0` and `num % part == 0`, increment `count`.
4. Return `count`.

## Complexity

- **Time:** O(d · k) where `d` is the number of digits (at most 10).
- **Space:** O(d) for the string.
