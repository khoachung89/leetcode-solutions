# 409. Longest Palindrome

**Difficulty:** Easy · **Tags:** Hash Table, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/longest-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using the letters of a string (case-sensitive, each used at most once), how long is the longest palindrome you can build?

## Idea

Order does not matter, only counts. A palindrome is mirrored pairs around an optional single middle letter. So every letter contributes all of its complete pairs, and if any letter has an odd count, one leftover letter can sit in the middle.

## Steps

1. Count each character.
2. Add `count - count % 2` for every character.
3. If any count is odd, add 1 for the center.

## Complexity

- **Time:** O(n).
- **Space:** O(1), the alphabet is fixed (52 letters).
