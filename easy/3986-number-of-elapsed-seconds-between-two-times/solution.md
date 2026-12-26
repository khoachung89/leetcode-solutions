# 3986. Number of Elapsed Seconds Between Two Times

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-elapsed-seconds-between-two-times/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two clock times in `HH:MM:SS` form on the same day are given, the second not earlier than the first. Return how many seconds pass between them.

## Idea
Turn each time into the number of seconds since midnight, `HH * 3600 + MM * 60 + SS`, and subtract. No day wrap is possible because the end is never earlier than the start.

## Steps
1. Split each string on `:` and parse the three numbers.
2. Convert each to seconds since midnight.
3. Return the difference.

## Complexity
- **Time:** O(1).
- **Space:** O(1).
