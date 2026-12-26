# 3813. Vowel-Consonant Score

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/vowel-consonant-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string mixes lowercase letters, digits and spaces. Divide the number of vowels by the number of consonants, rounding down, or give 0 when there is no consonant.

## Idea

Only letters matter: digits and spaces are neither vowels nor consonants, so they must be skipped rather than counted as consonants. One pass with two counters is enough.

## Steps

1. Walk the string; ignore any character that is not a lowercase letter.
2. Count it as a vowel if it is one of `a, e, i, o, u`, otherwise as a consonant.
3. Return `vowels // consonants` if there is at least one consonant, else 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
