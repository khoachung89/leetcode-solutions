# 3099. Harshad Number

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/harshad-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is a Harshad number when it is divisible by the sum of its digits. Return that digit sum if `x` is one, otherwise `-1`.

## Idea

Peel off digits with `% 10` and `/ 10` to get the digit sum `s`, then check `x % s == 0`. Since `x >= 1`, `s` is never 0.

## Steps

1. Sum the digits of `x`.
2. Return the sum if it divides `x`, else `-1`.

## Complexity

- **Time:** O(number of digits).
- **Space:** O(1).
