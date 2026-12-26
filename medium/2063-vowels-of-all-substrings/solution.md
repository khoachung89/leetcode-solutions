# 2063. Vowels of All Substrings

**Difficulty:** Medium · **Tags:** Math, String, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/vowels-of-all-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up, over every contiguous substring of a word, how many vowels that substring holds. The total can exceed 32 bits.

## Idea

Flip the double sum around: instead of asking how many vowels each substring has, ask how many substrings each vowel sits in. A substring contains index `i` exactly when it starts at one of `0..i` and ends at one of `i..n-1`, so position `i` is counted `(i + 1) * (n - i)` times.

## Steps

1. Let `n` be the length and `total = 0` (a 64-bit integer).
2. For every index `i` whose letter is a vowel, add `(i + 1) * (n - i)`.
3. Return `total`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
