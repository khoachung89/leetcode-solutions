# 917. Reverse Only Letters

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-only-letters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse the order of the English letters in a string while every other character (digits, punctuation) stays at its original position.

## Idea

This is the classic two-pointer reversal, except that each pointer first skips over characters that are not letters. Non-letters are never swapped, so they keep their places automatically.

## Steps

1. Put pointers `i` at the start and `j` at the end of a mutable copy of the string.
2. While `i < j`: if `s[i]` is not a letter, move `i` right; else if `s[j]` is not a letter, move `j` left; else swap them and move both.
3. Join and return.

## Complexity

- **Time:** O(n), each pointer moves at most n steps.
- **Space:** O(n) for the character array (strings are immutable).
