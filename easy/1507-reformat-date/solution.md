# 1507. Reformat Date

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/reformat-date/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A date is written in words like "day-with-ordinal month-abbreviation year". Rewrite it in the ISO form `YYYY-MM-DD`, with two digits for the month and the day.

## Idea

The input always has three space-separated parts in a fixed order, so no real parsing is needed. The day is its number followed by a two-letter ordinal suffix, the month is one of twelve fixed three-letter names, and the year is already in the right shape.

## Steps

1. Split the string on spaces into `day`, `month`, `year`.
2. Strip the last two characters of `day` (the suffix) and read the number.
3. Find the month's position in the list `Jan..Dec` and add 1.
4. Return `year-MM-DD`, padding month and day with a leading zero when needed.

## Complexity

- **Time:** O(1), the input has a bounded length.
- **Space:** O(1).
