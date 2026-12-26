# 1281. Subtract the Product and Sum of Digits of an Integer

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the decimal digits of a positive integer, multiply them together and add them together, and return the product minus the sum.

## Idea

`n % 10` is the last digit and `n // 10` drops it, so a loop that repeats these two operations visits every digit once. Keep a running product (starting at 1) and a running sum (starting at 0) as the digits come off.

## Steps

1. Set `product = 1`, `total = 0`.
2. While `n > 0`: take `digit = n % 10`, set `n = n // 10`, multiply `product` by `digit` and add `digit` to `total`.
3. Return `product - total`.

## Complexity

- **Time:** O(d), where d is the number of digits (about log10 n).
- **Space:** O(1).
