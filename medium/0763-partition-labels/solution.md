# 763. Partition Labels

**Difficulty:** Medium · **Tags:** Hash Table, Two Pointers, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/partition-labels/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string into as many consecutive pieces as possible so that no letter appears in more than one piece, and return the piece lengths in order.

## Idea

If a piece contains a letter, it must stretch at least to the last occurrence of that letter. So while scanning, keep `end`, the furthest last-occurrence among the letters seen in the current piece. When the scan index reaches `end`, nothing in the piece appears later, so cutting here is safe, and cutting as early as possible gives the most pieces.

## Steps

1. Record the last index of every letter.
2. Scan with `start` and `end`; at index `i` set `end = max(end, last[s[i]])`.
3. When `i == end`, output `end - start + 1` and set `start = i + 1`.

## Complexity

- **Time:** O(n): two passes over the string.
- **Space:** O(1): at most 26 letters to remember (plus the output).
