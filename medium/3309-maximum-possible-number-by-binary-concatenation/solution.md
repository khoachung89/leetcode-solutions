# 3309. Maximum Possible Number by Binary Concatenation

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given three positive integers, write each one in binary (no leading zeros), join the three strings in some order and read the result as a number. Return the largest number you can get.

## Idea

With only three numbers there are six orders, so trying them all is the simplest correct approach. Joining is done with shifts: append `x` by shifting the current value left by the bit length of `x` and OR-ing `x` in. The values stay below `2^21`, so 32-bit integers are enough.

## Steps

1. For each of the six orders of the three numbers, build the value with `value = (value << bitLength(x)) | x`.
2. Return the largest value.

## Complexity

- **Time:** O(1), six orders of three numbers.
- **Space:** O(1).
