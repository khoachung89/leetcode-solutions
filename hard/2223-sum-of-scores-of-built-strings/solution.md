# 2223. Sum of Scores of Built Strings

**Difficulty:** Hard · **Tags:** String, Binary Search, Rolling Hash, Suffix Array, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Problem on LeetCode](https://leetcode.com/problems/sum-of-scores-of-built-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string is built by adding characters to the front one at a time, so the intermediate strings are exactly its suffixes. The score of a suffix is the length of its longest common prefix with the full string. Return the sum of all scores.

## Idea

"Longest common prefix of `s` and the suffix starting at `i`" is precisely the definition of the Z-array, `z[i]`. The Z-algorithm computes all of it in linear time: it keeps the window `[left, right)` of the furthest-reaching match found so far. Inside that window, `s[i..right)` equals `s[i-left..right-left)`, so `z[i]` starts at `min(right - i, z[i - left])` and only characters beyond `right` are compared explicitly. Every explicit comparison that succeeds pushes `right` forward, so the total work is O(n). The answer is `n` (the full string's own score) plus the sum of `z[1..n-1]`.

## Steps

1. `z[0]` is not used; start `total = n`, `left = right = 0`.
2. For `i` from 1 to `n - 1`: if `i < right`, set `z[i] = min(right - i, z[i - left])`.
3. Extend `z[i]` while `s[z[i]] == s[i + z[i]]`.
4. If `i + z[i] > right`, move the window to `[i, i + z[i])`.
5. Add `z[i]` to `total`. Return `total` as a 64-bit value (up to about n²/2).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the Z-array.
