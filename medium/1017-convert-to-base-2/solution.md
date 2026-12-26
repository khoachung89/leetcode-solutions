# 1017. Convert to Base -2

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/convert-to-base-2/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a non-negative integer in base -2: a string of 0s and 1s whose digits weigh 1, -2, 4, -8, and so on from the right.

## Idea

This works like ordinary base conversion: the last digit is the remainder, then divide by the base. The only care needed is keeping the remainder in {0, 1}. Take `bit = n & 1` (0 or 1, the parity of `n`), then `n - bit` is even and can be divided exactly by -2. Repeat until `n` is 0 and read the bits in reverse.

## Steps

1. If `n` is 0, return "0".
2. While `n != 0`: take `bit = n & 1`, record it, and set `n = (n - bit) / -2`.
3. Reverse the recorded bits and join them.

Dividing exactly avoids differences between languages in how integer division rounds negative numbers.

## Complexity

- **Time:** O(log n).
- **Space:** O(log n) for the digits.
