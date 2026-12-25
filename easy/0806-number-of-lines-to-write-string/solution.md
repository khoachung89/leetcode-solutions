# 806. Number of Lines To Write String

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-lines-to-write-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters have given pixel widths and each line holds at most 100 pixels. Writing the string left to right, a letter that does not fit moves to a new line. Return the number of lines and the width used on the last one.

## Idea

A direct simulation: keep the width used on the current line; when the next letter would push it over 100, open a new line.

## Steps

1. Start with `lines = 1`, `used = 0`.
2. For each letter of width `w`: if `used + w > 100`, increment `lines` and reset `used` to 0.
3. Add `w` to `used`.
4. Return `[lines, used]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
