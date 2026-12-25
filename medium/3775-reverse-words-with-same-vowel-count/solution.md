# 3775. Reverse Words With Same Vowel Count

**Difficulty:** Medium · **Tags:** Two Pointers, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/reverse-words-with-same-vowel-count/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence of lowercase words separated by single spaces is given. Count the vowels in the first word, then reverse every later word that has the same number of vowels. The first word itself stays as it is.

## Idea

This is direct simulation: split into words, count vowels in the first word, then scan the others and reverse the ones whose vowel count matches.

## Steps

1. Split the string on spaces.
2. Count the vowels of the first word.
3. Reverse each later word with that vowel count.
4. Join the words with single spaces.

## Complexity

- **Time:** O(L), linear in the string length.
- **Space:** O(L) for the words.
