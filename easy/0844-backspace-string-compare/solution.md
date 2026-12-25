# 844. Backspace String Compare

**Difficulty:** Easy · **Tags:** Two Pointers, String, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/backspace-string-compare/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings are typed into an editor where `#` erases the previous character (if there is one). Tell whether both end up as the same text.

## Idea

Building both final strings with a stack works in O(n) space. To use O(1) space, read from the end: a `#` seen while walking backwards means "skip the next real character on the left". So from each end we can find the next character that survives, compare the two survivors, and move on. The strings are equal exactly when the survivors match pairwise and both run out at the same time.

## Steps

1. Put pointers `i` and `j` at the last index of each string.
2. Move each pointer left to its next surviving character: count `#` as a pending skip, use up a skip on a normal character, stop on a normal character when no skip is pending.
3. If either pointer fell off the start, return whether both did.
4. If the two characters differ, return false; otherwise step both pointers left and repeat.

## Complexity

- **Time:** O(n + m), each pointer only moves left.
- **Space:** O(1).
