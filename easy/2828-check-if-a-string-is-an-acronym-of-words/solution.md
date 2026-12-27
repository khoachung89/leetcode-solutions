# 2828. Check if a String Is an Acronym of Words

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/check-if-a-string-is-an-acronym-of-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string is exactly the first letters of a list of words, taken in order.

## Idea

The acronym has one letter per word, so the lengths must match first. After that, character `i` of the string must equal the first character of word `i`.

## Steps

1. If the number of words differs from the string's length, return false.
2. For each `i`, compare `words[i][0]` with `s[i]`; return false on a mismatch.
3. Return true.

## Complexity

- **Time:** O(n) for n words.
- **Space:** O(1).
