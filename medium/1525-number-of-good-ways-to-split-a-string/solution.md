# 1525. Number of Good Ways to Split a String

**Difficulty:** Medium · **Tags:** Hash Table, String, Dynamic Programming, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Cut the string into a non-empty left part and a non-empty right part. Count the cut positions where both parts contain the same number of distinct letters.

## Idea
Recounting distinct letters for each cut costs O(n) per cut. Instead, slide the cut from left to right once. The left side only gains letters (its distinct count goes up the first time a letter appears), and the right side only loses letters (its distinct count goes down when a letter's remaining count reaches zero). With counts for 26 letters, both numbers update in O(1) per step.

## Steps
1. Count every letter of `s` into `right`, and let `rightDistinct` be the number of non-zero counts.
2. Move the cut past `s[i]` for `i = 0 .. n - 2`: if `s[i]` is new on the left, increase `leftDistinct`; decrease `right[s[i]]` and, if it drops to zero, decrease `rightDistinct`.
3. Count the steps where `leftDistinct == rightDistinct`.

## Complexity
- **Time:** O(n).
- **Space:** O(1), two arrays of 26 entries.
