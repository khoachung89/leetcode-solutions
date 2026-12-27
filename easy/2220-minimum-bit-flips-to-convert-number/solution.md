# 2220. Minimum Bit Flips to Convert Number

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One flip toggles a single bit of a number. Count the fewest flips that turn `start` into `goal`.

## Idea

Each bit position is independent: a position needs exactly one flip if the two numbers differ there, and none otherwise. `start XOR goal` has a 1 exactly at those positions, so the answer is the number of set bits in it (the Hamming distance).

## Steps

1. `diff = start ^ goal`.
2. While `diff` is not zero, clear its lowest set bit with `diff &= diff - 1` and count.
3. Return the count.

## Complexity

- **Time:** O(number of differing bits), at most 32.
- **Space:** O(1).
