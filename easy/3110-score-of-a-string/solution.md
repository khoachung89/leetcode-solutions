# 3110. Score of a String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/score-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the absolute differences between the character codes of every two neighbouring characters of a string.

## Idea

This is a direct definition: one pass over the adjacent pairs, summing `|code(s[i]) - code(s[i - 1])|`.

## Steps

1. Start with `score = 0`.
2. For every `i` from 1 to `n - 1`, add the absolute difference of the codes of `s[i]` and `s[i - 1]`.
3. Return `score`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
