# 1780. Check if Number is a Sum of Powers of Three

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a positive integer can be written as a sum of powers of three in which no power is used twice.

## Idea

Writing `n` in base 3 already expresses it as a sum of powers of three, with each power used 0, 1 or 2 times, and that representation is unique. So a sum of distinct powers exists exactly when no base-3 digit equals 2. (A digit 2 cannot be "fixed" by using smaller powers instead: all distinct powers below `3^k` add up to `(3^k - 1) / 2 < 3^k`.)

## Steps

1. While `n > 0`: if `n % 3 == 2`, return false; otherwise `n //= 3`.
2. Return true.

## Complexity

- **Time:** O(log₃ n).
- **Space:** O(1).
