# 3114. Latest Time You Can Obtain After Replacing Characters

**Difficulty:** Easy · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A 12-hour clock time `"HH:MM"` (hours `00` to `11`, minutes `00` to `59`) has some digits replaced by `'?'`. Fill in the question marks to get the latest valid time.

## Idea

There are only 12 × 60 = 720 valid times. Walk them from `11:59` down to `00:00` and return the first one that agrees with the pattern at every non-`'?'` position. This avoids the case analysis of a digit-by-digit greedy (for example, the first hour digit may be `1` only if the second is `0`, `1` or `'?'`).

## Steps

1. For `h` from 11 down to 0 and `m` from 59 down to 0, format `t = HH:MM`.
2. If every character of `s` is `'?'` or equals the character of `t` at the same index, return `t`.

The input always admits at least one valid time, so the loop returns.

## Complexity

- **Time:** O(720 × 5), constant.
- **Space:** O(1).
