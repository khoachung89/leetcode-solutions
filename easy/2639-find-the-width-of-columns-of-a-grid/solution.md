# 2639. Find the Width of Columns of a Grid

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each column of an integer matrix, report how many characters its widest number takes when written in decimal, where a negative number's minus sign counts as a character.

## Idea

The width of a number is just the length of its string form, which already includes the `-`. Each column's answer is the maximum of those lengths over its rows.

## Steps

1. Start every column's width at 0.
2. For each cell, convert the value to a string and keep the larger of its length and the column's current width.
3. Return the widths.

## Complexity

- **Time:** O(m · n · d), where d ≤ 11 is the number of digits, so effectively O(mn).
- **Space:** O(n) for the answer.
