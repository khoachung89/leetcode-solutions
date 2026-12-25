# 3517. Smallest Palindromic Rearrangement I

**Difficulty:** Medium · **Tags:** String, Sorting, Counting Sort · [Problem on LeetCode](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The input is already a palindrome. Rearrange its letters into the lexicographically smallest palindrome.

## Idea

A palindrome is fixed by its first half (plus the middle letter for odd length). The first half of the input already holds exactly half of every letter, and the middle letter, if any, is forced (it is the only letter with an odd count). The smallest palindrome puts the smallest letters as early as possible, so sort the first half, keep the middle, and mirror. Counting sort makes this linear.

## Steps

1. Count the letters of the first half.
2. Write them out in alphabetical order to get the new half.
3. Return half + middle + reversed half.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output.
