# 520. Detect Capital

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/detect-capital/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a word uses capital letters in an accepted way: every letter capital, no letter capital, or only the first letter capital.

## Idea

All three accepted patterns are described by the number of capital letters: it equals the length, it is zero, or it is one and that one is the first letter. So counting capitals once is enough.

## Steps

1. Count the uppercase letters `caps`.
2. Return true if `caps == len(word)`, or `caps == 0`, or `caps == 1` and the first letter is uppercase.

## Complexity

- **Time:** O(n), one pass over the word.
- **Space:** O(1).
