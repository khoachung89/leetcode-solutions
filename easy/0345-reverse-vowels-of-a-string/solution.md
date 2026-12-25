# 345. Reverse Vowels of a String

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-vowels-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the string with only its vowels (a, e, i, o, u in either case) in reverse order; every other character stays at its place.

## Idea

This is problem 344 restricted to a subset of positions. Two pointers move toward each other from both ends; each one skips characters that are not vowels. When both point at vowels, swap them and move both. The k-th vowel from the left thus trades places with the k-th vowel from the right, which is exactly a reversal of the vowel sequence.

Strings are immutable in all four languages, so work on a character array and join it at the end.

## Steps

1. Convert the string to a character array; `i = 0`, `j = n - 1`.
2. While `i < j`:
   - if `chars[i]` is not a vowel, move `i` right;
   - else if `chars[j]` is not a vowel, move `j` left;
   - else swap them and move both.
3. Join the array back into a string.

## Complexity

- **Time:** O(n), each pointer passes each position at most once.
- **Space:** O(n) for the character array (the result needs that much anyway).
