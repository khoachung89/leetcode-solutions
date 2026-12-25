# 14. Longest Common Prefix

**Difficulty:** Easy · **Tags:** Array, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/longest-common-prefix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of words, return the longest string that every word starts with, or an empty string if they share no first letter.

## Idea

Line the words up on top of each other and read them column by column (a "vertical scan"). The common prefix keeps growing as long as every word has the same character in the current column. It ends at the first column where some word either has a different character or has already run out of characters. The first word can serve as the reference: the prefix can never be longer than it.

## Steps

1. Take `first = strs[0]` as the reference.
2. For each column `i` of `first`:
   - for every other word, if `i` equals its length or its `i`-th character differs from `first[i]`, return `first[0:i]`.
3. If the loop finishes, the whole of `first` is the prefix.

Stopping at the first mismatch means we never read past the answer, so short or very different words end the scan quickly. A trie of all words would also work, but builds far more than this question needs.

## Complexity

- **Time:** O(S), where S is the total number of characters across all words (in practice, n words × the prefix length + 1).
- **Space:** O(1) besides the returned string.
