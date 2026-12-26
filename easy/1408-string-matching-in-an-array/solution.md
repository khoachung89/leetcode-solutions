# 1408. String Matching in an Array

**Difficulty:** Easy · **Tags:** Array, String, String Matching · [Problem on LeetCode](https://leetcode.com/problems/string-matching-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of distinct words, return (in any order) every word that appears as a contiguous substring inside some other word of the list.

## Idea

The input is small (at most 100 words of at most 30 letters), so testing each word against every other word with the language's built-in substring search is fast enough. A word can only sit inside a strictly longer word (the words are distinct), which is a cheap filter before searching. Stop at the first containing word so each answer is added once.

## Steps

1. For each word `w` at index `i`:
2. Look at every other word `other`; if `other` is longer and contains `w`, add `w` to the result and move on to the next `w`.
3. Return the result.

## Complexity

- **Time:** O(n² · L²) in the worst case with naive substring search (n words, length L); tiny for the given limits.
- **Space:** O(1) besides the output.
