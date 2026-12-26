# 3674. Minimum Operations to Equalize Array

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation, Brainteaser · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-equalize-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An operation picks a contiguous range and overwrites every element in it with the bitwise AND of that range. Find the fewest operations that make all elements equal.

## Idea

If the array is already constant, nothing needs to be done. Otherwise, apply the operation once to the whole array: every element becomes the AND of all elements, so they are all equal. Zero operations cannot work in that case, so the answer is 1.

## Steps

1. If every element equals the first one, return 0.
2. Otherwise return 1.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
