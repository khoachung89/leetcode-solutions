# 3602. Hexadecimal and Hexatrigesimal Conversion

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n²` in base 16 and `n³` in base 36 (digits `0-9` then uppercase `A-Z`) and return the two strings glued together.

## Idea

Any base conversion is repeated division: the remainder of `x mod b` is the last digit, then continue with `x / b`. One digit table `0123456789ABC...Z` serves both bases, since base 16 only uses its first 16 symbols. `n³` can reach `10^9`, so use 64-bit arithmetic where the language needs it.

## Steps

1. Compute `n²` and `n³`.
2. Convert each by taking remainders and dividing until the value is 0, reading the digits in reverse.
3. Return the base-16 string followed by the base-36 string.

## Complexity

- **Time:** O(log n), the number of digits.
- **Space:** O(log n) for the result.
