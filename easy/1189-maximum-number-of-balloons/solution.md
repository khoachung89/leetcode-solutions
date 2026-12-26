# 1189. Maximum Number of Balloons

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-balloons/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using each character of the given text at most once, count how many full copies of the word "balloon" can be spelled.

## Idea

The word needs `b`, `a`, `n` once each and `l`, `o` twice each. Count every letter of the text; each required letter allows `available / needed` copies, and the scarcest letter decides the answer.

## Steps

1. Count the letters of the text.
2. For each letter of "balloon" with its required count `k`, compute `count / k` (integer division).
3. Return the minimum of those values.

## Complexity

- **Time:** O(n) to count the text.
- **Space:** O(1), at most 26 counters.
