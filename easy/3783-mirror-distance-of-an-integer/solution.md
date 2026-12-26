# 3783. Mirror Distance of an Integer

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/mirror-distance-of-an-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the absolute difference between an integer and the number formed by its digits in reverse order (leading zeros of the reversed number are dropped).

## Idea

Build the reversed number by repeatedly taking the last digit of `n` and appending it to the result, then return `|n - reversed|`.

## Steps

1. Reverse the digits with `rev = rev * 10 + x % 10`, `x //= 10`.
2. Return `abs(n - rev)`.

## Complexity

- **Time:** O(d), where d is the number of digits.
- **Space:** O(1).
