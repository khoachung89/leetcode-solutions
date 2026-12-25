# 476. Number Complement

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-complement/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Flip every bit of a positive integer's binary form, ignoring leading zeros, and return the resulting number.

## Idea

XOR with 1 flips a bit and XOR with 0 keeps it. So build a mask with ones exactly in the positions that `num` uses (from its highest set bit down to bit 0) and return `num ^ mask`. The mask is the smallest number of the form `2^k - 1` that is at least `num`; we grow it one bit at a time with `mask = mask << 1 | 1`. The loop stops at `2^31 - 1` at the latest, so a 32-bit signed integer never overflows.

## Steps

1. `mask = 1`.
2. While `mask < num`, set `mask = (mask << 1) | 1`.
3. Return `num ^ mask`.

## Complexity

- **Time:** O(log num), one step per bit.
- **Space:** O(1).
