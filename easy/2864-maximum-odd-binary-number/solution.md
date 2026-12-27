# 2864. Maximum Odd Binary Number

**Difficulty:** Easy · **Tags:** Math, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-odd-binary-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange the bits of a binary string (it has at least one `1`) into the largest odd binary number; leading zeros are allowed in the result.

## Idea

An odd binary number ends in `1`, so one of the ones is forced into the last position. A binary number with a fixed set of bits is largest when its ones sit as far left as possible, so all remaining ones go to the front and the zeros fill the middle.

## Steps

1. Count the ones, `c`.
2. Return `c - 1` ones, then all the zeros, then a single `1`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the result string.
