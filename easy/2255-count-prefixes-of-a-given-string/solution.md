# 2255. Count Prefixes of a Given String

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/count-prefixes-of-a-given-string/)

## What is asked

Count how many entries of a word list (duplicates counted separately) are prefixes of a given string `s`.

## Idea

A word is a prefix of `s` when it is no longer than `s` and matches the first characters of `s`. The built-in "starts with" test does exactly that, so we test each word once.

## Steps

1. Set a counter to 0.
2. For each word, if `s` starts with it, increment the counter.
3. Return the counter.

## Complexity

- **Time:** O(sum of word lengths), each test compares at most `len(word)` characters.
- **Space:** O(1).
