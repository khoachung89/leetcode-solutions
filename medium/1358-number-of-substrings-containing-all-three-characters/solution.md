# 1358. Number of Substrings Containing All Three Characters

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string uses only the letters `a`, `b` and `c`. Count its substrings that contain each of the three letters at least once.

## Idea

Count substrings by where they end. Fix the end index `i`. A substring `s[j..i]` contains all three letters exactly when `j` is not after the most recent occurrence of any letter, that is `j <= min(last[a], last[b], last[c])`. So the number of good substrings ending at `i` is `min(last) + 1`, and it is 0 while some letter has not appeared yet (its `last` is -1). This is the "at least" sliding-window count without moving a left pointer explicitly.

## Steps

1. Set `last = [-1, -1, -1]` and `total = 0`.
2. For each index `i`: record `last[s[i]] = i`, then add `min(last) + 1` to `total`.
3. Return `total`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
