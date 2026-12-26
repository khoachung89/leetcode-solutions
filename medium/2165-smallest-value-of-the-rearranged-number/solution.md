# 2165. Smallest Value of the Rearranged Number

**Difficulty:** Medium · **Tags:** Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/smallest-value-of-the-rearranged-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reorder the digits of an integer (keeping its sign) to get the smallest possible value, without a leading zero.

## Idea

The sign decides the direction. For a positive number we want the digits in ascending order, but zeros would end up in front, so we swap the smallest non-zero digit into the first position; the zeros that follow it are exactly where they should be. For a negative number the value is smallest when its magnitude is largest, so we sort the digits in descending order; zeros naturally go to the end and cannot lead.

## Steps

1. If `num < 0`, sort the digits of `-num` in descending order and return the negated result.
2. Otherwise sort the digits in ascending order.
3. Find the first non-zero digit and swap it with position 0 (nothing to do for `0` itself).
4. Return the number formed by the digits.

## Complexity

- **Time:** O(d log d) for d digits (at most 16), effectively constant.
- **Space:** O(d) for the digit array.
