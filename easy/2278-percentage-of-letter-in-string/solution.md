# 2278. Percentage of Letter in String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/percentage-of-letter-in-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Report what share of a string's characters equal a given letter, as a whole-number percentage rounded down.

## Idea

Count the matching characters, multiply by 100 first and only then divide by the length. Integer division then rounds down for free, and multiplying before dividing avoids losing the fraction (dividing first would give 0 for anything under 100%).

## Steps

1. Count the characters equal to `letter`.
2. Return `count * 100 / len(s)` with integer division.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1).
