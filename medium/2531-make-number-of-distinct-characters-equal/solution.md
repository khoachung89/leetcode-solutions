# 2531. Make Number of Distinct Characters Equal

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/make-number-of-distinct-characters-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lowercase words are given. You must do exactly one swap: take one character from the first word and one from the second and exchange them. Decide whether, after that single swap, both words can contain the same number of distinct letters.

## Idea

Only the letters involved matter, not their positions. There are at most 26 letters on each side, so try every pair `(a from word1, b from word2)` and work out the new distinct counts in O(1) from the letter counts:

- If `a == b`, nothing changes.
- Otherwise word1 loses a distinct letter when `a` occurred once there, and gains one when `b` was absent there. Word2 is symmetric with `b` leaving and `a` arriving.

## Steps

1. Count the letters of each word and the number of distinct letters `d1`, `d2`.
2. For every letter `a` present in word1 and `b` present in word2:
   - if `a == b`, succeed when `d1 == d2`;
   - else compute `n1 = d1 - [c1[a] == 1] + [c1[b] == 0]` and `n2 = d2 - [c2[b] == 1] + [c2[a] == 0]`; succeed when they are equal.
3. If no pair works, return false.

## Complexity

- **Time:** O(n + m + 26²).
- **Space:** O(26).
