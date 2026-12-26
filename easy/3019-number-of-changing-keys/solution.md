# 3019. Number of Changing Keys

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/number-of-changing-keys/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string was typed letter by letter. Shift does not count as a different key, so `a` and `A` are the same key. Count how many times the typist had to move to a different key.

## Idea

A key change happens exactly between two neighbouring characters that differ once both are lowercased. Count those positions.

## Steps

1. Lowercase the string (or each character as it is compared).
2. For every `i >= 1`, add one when `s[i]` and `s[i - 1]` differ.

## Complexity

- **Time:** O(n).
- **Space:** O(1) (O(n) for the lowercased copy in JS/TS).
