# 3750. Minimum Number of Flips to Reverse Binary String

**Difficulty:** Easy · **Tags:** Math, Two Pointers, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n` in binary without leading zeros. Count the fewest single-bit flips that turn this string into its own reversal (the reversal of the original string).

## Idea

The target is fixed: position `i` must become the original bit at the mirrored position `L - 1 - i`. A position needs a flip exactly when it differs from its mirror, and flips at different positions do not interact. Mismatches come in mirrored pairs, so the answer is always even.

## Steps

1. Build the binary string `s` of length `L`.
2. Count the indices `i` with `s[i] != s[L - 1 - i]`.

## Complexity

- **Time:** O(log n).
- **Space:** O(log n) for the string.
