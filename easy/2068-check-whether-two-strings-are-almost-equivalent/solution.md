# 2068. Check Whether Two Strings are Almost Equivalent

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether, for every lowercase letter, its number of occurrences in the two words differs by at most 3.

## Idea

Only the per-letter counts matter, so one array of 26 differences is enough: add one for each letter of the first word, subtract one for each letter of the second, then look for any entry whose absolute value is above 3.

## Steps

1. Make `diff` of 26 zeros.
2. Increment `diff[c]` for each letter of `word1`, decrement it for each letter of `word2`.
3. Return true when every `|diff[c]| <= 3`.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(26) = O(1).
