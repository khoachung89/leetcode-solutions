# 461. Hamming Distance

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/hamming-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the bit positions in which two non-negative integers differ.

## Idea

XOR gives 1 exactly where the bits differ, so the answer is the number of 1 bits in `x ^ y`. To count them, repeatedly clear the lowest set bit with `z &= z - 1` (subtracting 1 flips the lowest 1 and the zeros below it, and the AND drops that 1); the loop runs once per set bit. Built-in popcounts (`int.bit_count`, `BitOperations.PopCount`) do the same.

## Steps

1. `z = x ^ y`.
2. While `z != 0`: `z &= z - 1`, add 1 to the count.
3. Return the count.

## Complexity

- **Time:** O(number of differing bits), at most 31.
- **Space:** O(1).
