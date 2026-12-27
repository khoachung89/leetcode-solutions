# 2185. Counting Words With a Given Prefix

**Difficulty:** Easy · **Tags:** Array, String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/counting-words-with-a-given-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many words in a list begin with a given string.

## Idea

Check each word with the language's "starts with" test. A word shorter than the prefix can never match, which `startsWith` already handles.

## Steps

1. For each word, test whether it starts with `pref`.
2. Return the number of matches.

## Complexity

- **Time:** O(n · m), with n words and m the prefix length.
- **Space:** O(1).
