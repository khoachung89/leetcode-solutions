# 3163. String Compression III

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/string-compression-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Compress a string by repeatedly taking the longest prefix made of one repeated character, but at most 9 characters long, and writing its length followed by the character.

## Idea

This is run-length encoding where each run is capped at 9, so the count is always a single digit. A long run of the same letter simply produces several pieces, such as `9a9a2a`. One left-to-right scan with two pointers does it.

## Steps

1. Start at `i = 0`. Advance `j` from `i` while `j < n`, `j - i < 9` and `word[j] == word[i]`.
2. Append `str(j - i) + word[i]`, then set `i = j`.
3. Repeat until the end; join the pieces (a StringBuilder in C#).

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.
