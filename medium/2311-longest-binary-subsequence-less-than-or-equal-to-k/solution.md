# 2311. Longest Binary Subsequence Less Than or Equal to K

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy, Memoization · [Problem on LeetCode](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a binary string, pick a subsequence (leading zeros allowed, empty counts as 0) whose value as a binary number is at most `k`. Return the greatest possible length.

## Idea

Two observations make a greedy pass work:

- **Zeros are free.** Keeping a `0` adds length without adding value (it only shifts the bits to its left), so every `0` of the string should be kept.
- **Low bits are cheap.** A kept `1` costs `2^p`, where `p` is the number of kept characters to its right. Scanning from the right, each `1` costs the least it ever can at the moment we see it, and taking a cheaper `1` never stops a costlier one from fitting better. So walk from the right and keep each `1` while the total still fits in `k`.

Since the scan keeps every zero it passes, the position `p` of the next kept character is just the count of kept characters so far. Because `k < 2^30`, a `1` at position 30 or more can never fit, which also keeps the arithmetic small.

## Steps

1. Set `length = 0`, `value = 0`.
2. Scan `s` from the last character to the first:
   - for a `0`, do `length += 1`;
   - for a `1`, if `length < 30` and `value + 2^length <= k`, add `2^length` to `value` and do `length += 1`; otherwise skip it.
3. Return `length`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
