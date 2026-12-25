# 3895. Count Digit Appearances

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/count-digit-appearances/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many times a given decimal digit occurs across all numbers of an array.

## Idea

Peel each number apart with `% 10` and `/ 10` and compare each last digit with the target. Every value is positive, so a number never "has no digits", and a zero digit is only counted where it really appears (inside a number like 105 or at the end of 10).

## Steps

1. For each number, while it is positive, compare `x % 10` with `digit`, then divide by 10.
2. Sum the matches.

## Complexity

- **Time:** O(n · d), where `d <= 7` is the number of digits.
- **Space:** O(1).
