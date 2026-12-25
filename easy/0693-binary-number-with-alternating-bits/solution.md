# 693. Binary Number with Alternating Bits

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/binary-number-with-alternating-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every two neighbouring bits in the binary form of a positive integer differ (like `101` or `1010`).

## Idea

If neighbouring bits always differ, then `n` and `n >> 1` disagree in every position up to the top bit, so `x = n ^ (n >> 1)` is a solid block of ones such as `0b1111`. A number is a block of ones exactly when `x + 1` is a power of two, i.e. `x & (x + 1) == 0`.

## Steps

1. `x = n ^ (n >> 1)`.
2. Return `(x & (x + 1)) == 0`.

In C# compute in `long` so `x + 1` cannot overflow when `x = 2^31 - 1`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
