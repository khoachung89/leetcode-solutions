# 190. Reverse Bits

**Difficulty:** Easy · **Tags:** Divide and Conquer, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/reverse-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Treat a number as exactly 32 bits (leading zeros included) and return the number you get by reading those bits in the opposite order.

## Idea

Reversing is the same as popping bits off one end and pushing them onto the other. Take the lowest bit of `n`, append it to the right of the result (after shifting the result left), then drop that bit from `n`. After 32 rounds the first bit taken out is the highest bit of the result.

All 32 rounds must run even when `n` becomes 0 early, because the trailing zeros of the input become leading positions that push the other bits up.

## Steps

1. Start with `result = 0`.
2. Repeat 32 times: `result = (result << 1) | (n & 1)`, then `n >>= 1`.
3. Return `result`.

In JavaScript/TypeScript the bit operators produce signed 32-bit values, so the result is passed through `>>> 0` to keep it unsigned. C# uses `uint`.

## Complexity

- **Time:** O(1), always 32 iterations.
- **Space:** O(1).
