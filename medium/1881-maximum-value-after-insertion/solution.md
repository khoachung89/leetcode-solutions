# 1881. Maximum Value after Insertion

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-value-after-insertion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A possibly negative integer is given as a string, together with one digit `x` from 1 to 9. Place `x` somewhere among the digits (not in front of a minus sign) so that the resulting number is as large as possible, and return it as a string.

## Idea

All candidates have the same length, so they compare digit by digit from the left, and the earliest position that differs decides.

- **Positive number:** we want the result large. Going left to right, keep the original digit as long as it is at least `x` (putting `x` there would not help, or would hurt). At the first digit smaller than `x`, inserting `x` in front of it raises that position, which beats every later choice. If no digit is smaller, append `x` at the end.
- **Negative number:** the value is largest when the magnitude is smallest. Mirror the rule: skip digits that are at most `x` and insert before the first digit greater than `x`, or at the end.

Ties go past the equal digit; inserting before or after an equal digit gives the same string anyway.

## Steps

1. If `n` starts with `-`, scan from index 1 while `n[i] <= x`; otherwise scan from index 0 while `n[i] >= x`.
2. Return `n[:i] + x + n[i:]`.

## Complexity

- **Time:** O(len(n)) for the scan and the new string.
- **Space:** O(len(n)) for the result.
