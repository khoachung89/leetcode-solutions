# 3042. Count Prefix and Suffix Pairs I

**Difficulty:** Easy · **Tags:** Array, String, Trie, Rolling Hash, String Matching, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index pairs `i < j` where `words[i]` is both a prefix and a suffix of `words[j]`.

## Idea

With at most 50 short words, test every pair directly with the built-in "starts with" and "ends with" checks. For the large version (3045) see the trie of (prefix, suffix) character pairs.

## Steps

1. For every `j` and every `i < j`, test `words[j].startsWith(words[i])` and `words[j].endsWith(words[i])`.
2. Count the pairs where both hold.

## Complexity

- **Time:** O(n² · L), with `L` the word length.
- **Space:** O(1).
