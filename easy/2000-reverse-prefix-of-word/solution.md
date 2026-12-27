# 2000. Reverse Prefix of Word

**Difficulty:** Easy · **Tags:** Two Pointers, String, Stack · [Problem on LeetCode](https://leetcode.com/problems/reverse-prefix-of-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a word and a character, reverse the part of the word from the start up to and including the first occurrence of that character. If the character does not occur, return the word unchanged.

## Idea

Only the first occurrence matters, so one search finds the cut point `k`. Reversing `word[0..k]` is a classic two-pointer swap (or a built-in reverse of the prefix); the rest of the word stays as it is.

## Steps

1. Find `k`, the index of the first `ch` in `word`.
2. If there is none, return `word`.
3. Otherwise return the reversed prefix `word[0..k]` followed by `word[k+1..]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the new string (strings are immutable in all four languages).
