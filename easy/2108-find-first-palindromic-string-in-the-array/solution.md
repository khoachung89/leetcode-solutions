# 2108. Find First Palindromic String in the Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Scan a list of lowercase words and return the first one that reads the same forwards and backwards, or an empty string if none does.

## Idea

Check each word in order with two pointers: one at the start, one at the end, moving inward while the characters match. If they meet or cross, the word is a palindrome and is the answer. This avoids building a reversed copy of every word.

## Steps

1. For each word, set `i = 0`, `j = len - 1`.
2. While `i < j` and `w[i] == w[j]`, move both inward.
3. If `i >= j`, return the word.
4. After the loop, return `""`.

## Complexity

- **Time:** O(L), where L is the total length of the words.
- **Space:** O(1).
