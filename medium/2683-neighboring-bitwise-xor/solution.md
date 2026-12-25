# 2683. Neighboring Bitwise XOR

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/neighboring-bitwise-xor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A hidden binary array `original` of length `n` produced `derived`, where each `derived[i]` is the XOR of `original[i]` and its next neighbour, wrapping around at the end. Given `derived`, say whether some binary `original` could have produced it.

## Idea

XOR all of `derived` together. Each `original[i]` appears in exactly two terms (`derived[i - 1]` and `derived[i]`, cyclically), and `a ^ a = 0`, so the total is always 0 for a valid array. Conversely, if the total is 0, set `original[0] = 0` and fill the rest left to right with `original[i + 1] = original[i] ^ derived[i]`; the zero total guarantees the wrap-around equation also holds. So the answer is exactly "the XOR of `derived` is 0".

## Steps

1. XOR every value of `derived`.
2. Return whether the result is 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
