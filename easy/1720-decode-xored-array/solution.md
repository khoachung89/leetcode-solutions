# 1720. Decode XORed Array

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/decode-xored-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden array was turned into `encoded`, where each entry is the XOR of two neighbouring elements of the hidden array. Given `encoded` and the hidden array's first element, rebuild the hidden array.

## Idea

XOR undoes itself: if `e = a ^ b`, then `a ^ e = a ^ a ^ b = b`. Knowing the first element, each encoded value gives the next element directly, so we walk left to right.

## Steps

1. Start the result with `first`.
2. For each `e` in `encoded`, append `last ^ e`.
3. Return the result.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output (O(1) extra).
