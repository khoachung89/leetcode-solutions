# 405. Convert a Number to Hexadecimal

**Difficulty:** Easy · **Tags:** Math, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/convert-a-number-to-hexadecimal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write a 32-bit signed integer in lowercase hexadecimal without built-in conversion helpers. Negative numbers use their two's complement bit pattern, and there are no leading zeros (zero itself is `"0"`).

## Idea

One hex digit is exactly four bits. Reinterpret the number as an unsigned 32-bit value (so `-1` becomes `0xffffffff`), then repeatedly take the lowest four bits as a digit and shift right by four. Because the value is unsigned, the shift brings in zeros and the loop stops after at most 8 digits; with a signed arithmetic shift a negative number would never reach zero.

## Steps

1. Return `"0"` for zero.
2. Convert to the unsigned 32-bit view: `num & 0xFFFFFFFF` in Python, `num >>> 0` in JS/TS, a `uint` cast in C#.
3. While the value is non-zero, prepend the digit for `value & 15` and shift right by 4 (logical shift).

## Complexity

- **Time:** O(1), at most 8 iterations.
- **Space:** O(1).
