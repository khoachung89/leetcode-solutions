# 1545. Find Kth Bit in Nth Binary String

**Difficulty:** Medium · **Tags:** String, Recursion, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A family of binary strings starts with `"0"`, and each next string is the previous one, then `"1"`, then the previous one inverted and reversed. Return the `k`-th character (1-based) of the `n`-th string.

## Idea

The `n`-th string has length `2^n - 1` with its middle at position `2^(n-1)`, which is always `1`. Left of the middle sits the previous string unchanged. Right of the middle sits its mirror image with bits inverted: position `k` there corresponds to position `2^n - k` of the previous string, flipped. So we never build the string; we walk `k` down level by level, counting how many times it was mirrored.

## Steps

1. Keep a flag `flip = false`.
2. While `n > 1`: let `mid = 2^(n-1)`.
   - If `k == mid`, the bit is `1` (or `0` if `flip`).
   - If `k > mid`, set `k = 2^n - k` and toggle `flip`.
   - Decrease `n`.
3. At `n = 1` the string is `"0"`, so return `0` (or `1` if `flip`).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
