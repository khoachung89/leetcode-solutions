# 191. Number of 1 Bits

**Difficulty:** Easy · **Tags:** Divide and Conquer, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-1-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many bits are set to 1 in the binary form of a non-negative 32-bit number (its "population count" or Hamming weight).

## Idea

Subtracting 1 from a number flips its lowest set bit to 0 and every bit below it to 1. ANDing with the original therefore removes exactly that lowest set bit and leaves the rest untouched. Repeating `n &= n - 1` until `n` is 0 takes one step per set bit, so the number of steps is the answer.

## Steps

1. `count = 0`.
2. While `n != 0`: `n &= n - 1`, `count += 1`.
3. Return `count`.

The tests use values up to 2^32 - 1. C# takes a `uint`. In JavaScript/TypeScript `&` returns a signed 32-bit number, but it holds the same bit pattern, so the loop still ends at 0 after one step per set bit.

## Complexity

- **Time:** O(k) where k is the number of set bits (at most 32).
- **Space:** O(1).
