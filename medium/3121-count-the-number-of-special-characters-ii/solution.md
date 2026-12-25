# 3121. Count the Number of Special Characters II

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-special-characters-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A letter counts when it shows up in both cases and every lowercase copy of it comes before every uppercase copy. Count such letters.

## Idea

The condition "all lowercase before all uppercase" only depends on two positions: the last lowercase occurrence and the first uppercase occurrence. If the last lowercase one is before the first uppercase one, every pair is in the right order; otherwise some pair is not.

## Steps

1. Keep `lastLower[c]` (last index of the lowercase letter) and `firstUpper[c]` (first index of the uppercase letter), both starting at -1.
2. Scan the word once, updating `lastLower` on every lowercase letter and `firstUpper` only the first time an uppercase letter appears.
3. Count the letters where both indexes exist and `lastLower[c] < firstUpper[c]`.

## Complexity

- **Time:** O(n), one pass plus 26 checks.
- **Space:** O(1), two arrays of 26.
