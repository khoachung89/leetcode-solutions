# 3226. Number of Bit Changes to Make Two Integers Equal

**Difficulty:** Easy · **Tags:** Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may turn any 1 bit of `n` into 0. How many such changes make `n` equal to `k`? Return -1 if it cannot be done.

## Idea

Bits can only go from 1 to 0, never the other way. So every 1 bit of `k` must already be 1 in `n`, which is the test `n & k == k`. When it holds, the bits to clear are exactly the positions where `n` has 1 and `k` has 0, that is the ones of `n ^ k`, and the answer is their count.

## Steps

1. If `n & k != k`, return -1.
2. Otherwise return the number of set bits of `n ^ k`.

## Complexity

- **Time:** O(1) (at most 32 bits).
- **Space:** O(1).
