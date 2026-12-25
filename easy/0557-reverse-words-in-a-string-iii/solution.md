# 557. Reverse Words in a String III

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-words-in-a-string-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse the letters of every word in a sentence while keeping the words in their places and the single spaces between them.

## Idea

Each word is an independent segment between spaces. Find the segment boundaries in one pass and reverse each segment in place with two pointers that move toward each other.

## Steps

1. Copy the string into a character array and set `start = 0`.
2. Walk `i` from 0 to the length (inclusive). When `i` reaches the end or a space, the word is `chars[start..i-1]`: swap its ends inward until the pointers meet.
3. Set `start = i + 1` and continue.
4. Join the array back into a string.

## Complexity

- **Time:** O(n), each character is visited a constant number of times.
- **Space:** O(n) for the character array (strings are immutable in all four languages).
