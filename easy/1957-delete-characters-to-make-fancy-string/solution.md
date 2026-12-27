# 1957. Delete Characters to Make Fancy String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/delete-characters-to-make-fancy-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove as few characters as possible from a string so that no character appears three times in a row, and return the resulting string.

## Idea

Inside a run of `m` equal characters we must delete at least `m - 2` of them, and keeping exactly two of every run is enough. Building the answer left to right, a character is dropped exactly when the last two characters already kept are equal to it.

## Steps

1. Start with an empty output buffer.
2. For each character `ch`: if the buffer ends with `ch, ch`, skip it; otherwise append it.
3. Return the buffer as a string.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the output.
