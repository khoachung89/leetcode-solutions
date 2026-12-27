# 1736. Latest Time by Replacing Hidden Digits

**Difficulty:** Easy · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 24-hour time `hh:mm` has some digits replaced by `?`. Fill them in to get the latest valid time.

## Idea

Earlier digits weigh more, so fill from left to right with the largest digit that still allows a valid time:

- First hour digit: `2` if the second digit is unknown or at most 3, otherwise `1` (hours 24 to 29 do not exist).
- Second hour digit: `3` if the hour starts with 2, otherwise `9`.
- First minute digit: `5`. Second minute digit: `9`.

## Steps

1. Copy the string into a character array.
2. Apply the four rules above, each only when that position is `?`.
3. Join and return.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
