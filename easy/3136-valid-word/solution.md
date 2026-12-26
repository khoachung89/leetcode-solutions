# 3136. Valid Word

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/valid-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a word is valid: at least 3 characters, only English letters and digits, at least one vowel and at least one consonant.

## Idea

Every rule is a property of single characters, so one pass that classifies each character (vowel, consonant, digit or anything else) settles them all.

## Steps

1. Return `false` if the word is shorter than 3.
2. For each character: a letter marks vowel or consonant; a digit is fine; anything else means `false`.
3. Return `true` only if both a vowel and a consonant were seen.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
