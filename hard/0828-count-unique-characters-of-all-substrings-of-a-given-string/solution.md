# 828. Count Unique Characters of All Substrings of a Given String

**Difficulty:** Hard · **Tags:** Hash Table, String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every substring of an uppercase string, count the letters that occur exactly once in it, and return the sum of those counts over all substrings.

## Idea

Turn the sum around: instead of asking "how many unique letters does this substring have?", ask "in how many substrings is the letter at position `i` the only copy of itself?". If the same letter last appeared at `p` (or `-1`) and next appears at `q` (or `n`), a substring keeps `s[i]` unique exactly when it starts in `(p, i]` and ends in `[i, q)`. That gives `(i - p) * (q - i)` substrings, and the answer is the sum of this over all positions.

## Steps

1. For each letter keep its two most recent positions `prev2` and `prev1` (both `-1` at first).
2. Scan the string. At position `i` with letter `c`, the occurrence at `prev1[c]` now knows its next copy (`i`), so add `(prev1[c] - prev2[c]) * (i - prev1[c])` if `prev1[c]` exists.
3. Shift: `prev2[c] = prev1[c]`, `prev1[c] = i`.
4. After the scan, close every letter's last occurrence with `n` as its next position.

## Complexity

- **Time:** O(n), one pass plus 26 final steps.
- **Space:** O(1), two arrays of size 26.
