# 1684. Count the Number of Consistent Strings

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-consistent-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a set of allowed lowercase letters and a list of words, count the words made only of allowed letters.

## Idea

Only 26 letters exist, so the allowed set fits in the bits of one integer. Checking a letter is then a single shift and AND.

## Steps

1. Build `mask` with bit `c - 'a'` set for every allowed letter `c`.
2. For each word, check every letter's bit in `mask`; stop at the first missing one.
3. Count the words that pass.

## Complexity

- **Time:** O(|allowed| + total length of the words).
- **Space:** O(1).
