# 1513. Number of Substrings With Only 1s

**Difficulty:** Medium · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-substrings-with-only-1s/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary string, count its substrings (by position) that contain only the character `'1'`, modulo `10^9 + 7`.

## Idea

Count each substring at its last character. If the current position closes a run of `r` consecutive ones, exactly `r` all-ones substrings end here (lengths `1..r`), and a `'0'` ends every such substring. So the answer is the sum of the running run length over all positions, which equals `L * (L + 1) / 2` per maximal run of length `L`.

## Steps

1. Keep `run`, the length of the current block of ones, and `total`.
2. For each character: `run = run + 1` on `'1'`, otherwise `run = 0`; then add `run` to `total` (modulo `10^9 + 7`).
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
