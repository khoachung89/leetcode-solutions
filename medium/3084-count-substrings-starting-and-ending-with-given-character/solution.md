# 3084. Count Substrings Starting and Ending with Given Character

**Difficulty:** Medium · **Tags:** Math, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings of `s` whose first and last characters are both the character `c`.

## Idea

Such a substring is fixed by choosing its start and its end among the positions holding `c`, with start ≤ end. If `c` occurs `m` times, that is `m` single-character substrings plus `m · (m - 1) / 2` pairs, so `m · (m + 1) / 2` in total. The answer can exceed 32 bits (`m` up to 10^5).

## Steps

1. Count the occurrences `m` of `c`.
2. Return `m · (m + 1) / 2` as a 64-bit integer.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
