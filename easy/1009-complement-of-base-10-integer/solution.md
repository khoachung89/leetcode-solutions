# 1009. Complement of Base 10 Integer

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/complement-of-base-10-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Flip every bit of a non-negative integer's binary form (no leading zeros, and `0` is the single digit `0`) and return the result as a number.

## Idea

Flipping bits is XOR with ones, but only over the digits that are actually written. So build a mask `11...1` exactly as wide as `n` and return `n XOR mask`. Starting the mask at `1` handles `n = 0`, whose answer is `1`. Since every bit of `n` lies inside the mask, `n XOR mask` also equals `mask - n`, which the JS/TS versions use to avoid signed 32-bit shifts.

## Steps

1. `mask = 1`.
2. While `mask < n`, set `mask = mask * 2 + 1`.
3. Return `n XOR mask`.

## Complexity

- **Time:** O(log n), one step per bit.
- **Space:** O(1).
