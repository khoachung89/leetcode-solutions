# 3146. Permutation Difference between Two Strings

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/permutation-difference-between-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings hold the same distinct letters in different orders. Add up, over all letters, how far apart the letter's positions are in the two strings.

## Idea

Since every letter appears once, remember where each letter sits in `s` (a 26-slot table is enough), then walk `t` and add the absolute difference of positions.

## Steps

1. Record `pos[c]`, the index of letter `c` in `s`.
2. For each index `j` of `t`, add `|pos[t[j]] - j|`.
3. Return the sum.

## Complexity

- **Time:** O(n).
- **Space:** O(1), a table of 26 entries.
