# 342. Power of Four

**Difficulty:** Easy · **Tags:** Math, Bit Manipulation, Recursion · [Problem on LeetCode](https://leetcode.com/problems/power-of-four/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a 32-bit signed integer equals 4 raised to some non-negative whole power.

## Idea

`4^k = 2^(2k)`, so in binary a power of four has exactly one 1 bit and that bit is at an even position (0, 2, 4, ...).

- "Exactly one bit" for a positive `n` is the classic test `n & (n - 1) == 0` (removing the lowest set bit leaves nothing).
- "At an even position" is checked with the mask `0x55555555` (binary `0101...0101`), which has 1s exactly at the even positions.

Negative numbers and 0 are never powers of four, so require `n > 0` first. No loop is needed. (A loop that keeps dividing by 4 also works in O(log n).)

## Steps

1. Return false if `n <= 0`.
2. Return false if `n & (n - 1) != 0` (more than one bit set).
3. Return whether `n & 0x55555555 != 0`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
