# 1941. Check if All Characters Have Equal Number of Occurrences

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every letter that appears in a lowercase string appears the same number of times.

## Idea

Count each letter in a 26-slot array. Letters that never appear have count zero and must be ignored; among the rest, all counts must be one and the same value.

## Steps

1. Count the letters of `s`.
2. Collect the non-zero counts (into a set, or compare each one with the first non-zero count found).
3. The answer is true exactly when there is a single distinct non-zero count.

## Complexity

- **Time:** O(n + 26).
- **Space:** O(26).
