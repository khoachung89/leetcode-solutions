# 1837. Sum of Digits in Base K

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/sum-of-digits-in-base-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a base-10 number in base `k`, read each base-`k` digit as an ordinary number, and return their sum.

## Idea

`n % k` is the last digit of `n` in base `k`, and `n / k` (integer division) removes it. Repeating until `n` reaches zero visits every digit once; we only need their sum, so the digits are never stored.

## Steps

1. `total = 0`.
2. While `n > 0`: add `n % k` to `total`, then `n = n / k`.
3. Return `total`.

## Complexity

- **Time:** O(log_k n), one step per digit.
- **Space:** O(1).
