# 1221. Split a String in Balanced Strings

**Difficulty:** Easy · **Tags:** String, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/split-a-string-in-balanced-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of `'L'` and `'R'` has equally many of each letter. Cut it into consecutive pieces so that every piece also has equally many `'L'` and `'R'`, and return the largest number of pieces possible.

## Idea

Track a running balance (+1 for `'R'`, -1 for `'L'`). A piece can end exactly where the balance returns to zero. Cutting at the first such point is always safe: the rest of the string still has balance zero, so it can still be split, and cutting earlier never loses a cut that a later choice could have made. So the answer is just how many times the balance hits zero.

## Steps

1. Set `balance = 0` and `pieces = 0`.
2. For each character, add 1 for `'R'` or subtract 1 for `'L'`.
3. Whenever `balance` becomes 0, increase `pieces`.
4. Return `pieces`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
