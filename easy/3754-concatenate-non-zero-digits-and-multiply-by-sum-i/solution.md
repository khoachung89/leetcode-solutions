# 3754. Concatenate Non-Zero Digits and Multiply by Sum I

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Drop the zero digits of `n`, read what is left as a number `x` (0 if nothing is left), and return `x` times the sum of its digits.

## Idea

One pass over the decimal digits builds `x` and the digit sum at the same time: every non-zero digit `d` turns `x` into `10x + d` and adds `d` to the sum. Zeros add nothing to the sum, so the digit sum of `x` equals the digit sum of `n`.

## Steps

1. Set `x = 0` and `sum = 0`.
2. For every digit `d` of `n` from the left: if `d != 0`, set `x = 10x + d` and `sum += d`.
3. Return `x * sum` (it can exceed 32 bits, so use a 64-bit result).

## Complexity

- **Time:** O(log n), one step per digit
- **Space:** O(1)
