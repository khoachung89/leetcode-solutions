# 809. Expressive Words

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/expressive-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word can be stretched by lengthening a run of one repeated letter so that the run ends up with at least 3 letters. Count how many query words can be stretched into the given string `s`.

## Idea

Compare the two strings run by run (a run is a maximal block of one letter). The letters of matching runs must be equal, and for run lengths `ls` (in `s`) and `lw` (in the word): either `ls == lw`, or `ls > lw` and `ls >= 3`. A run can never shrink. Two pointers walk both strings at once, so no explicit run list is needed.

## Steps

1. For each word, set `i = j = 0`.
2. While both pointers are in range: if the letters differ, fail; otherwise measure the run of that letter in both strings.
3. Fail if `ls < lw`, or if `ls != lw` and `ls < 3`.
4. After the loop, the word matches only if both strings were fully consumed.
5. Count the matching words.

## Complexity

- **Time:** O(|s| · W + total word length) for W words.
- **Space:** O(1).
