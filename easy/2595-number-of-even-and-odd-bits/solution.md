# 2595. Number of Even and Odd Bits

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-even-and-odd-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Look at the binary form of a positive integer with bit 0 as the least significant. Return two numbers: how many 1-bits sit at even positions and how many at odd positions.

## Idea

Shift the number right one bit at a time while tracking the position. The lowest bit `n & 1` is added to the counter chosen by the position's parity `i & 1`. An equivalent one-liner uses masks: popcount of `n & 0x5555...` for even positions and of `n & 0xAAAA...` for odd ones.

## Steps

1. `counts = [0, 0]`, `i = 0`.
2. While `n > 0`: `counts[i & 1] += n & 1`, shift `n` right, increment `i`.
3. Return `counts`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
