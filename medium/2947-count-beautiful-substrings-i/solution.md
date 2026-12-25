# 2947. Count Beautiful Substrings I

**Difficulty:** Medium · **Tags:** Hash Table, Math, String, Enumeration, Number Theory, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-beautiful-substrings-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the substrings in which the number of vowels equals the number of consonants and the product of the two counts is a multiple of `k`.

## Idea

The string is short, so we can try every start position and extend the end one character at a time, keeping running vowel and consonant counts. Each extension updates the counts in O(1), so checking each substring is constant work.

## Steps

1. For each start `i`, set `v = c = 0`.
2. Extend `j` from `i` to the end; increase `v` for a vowel, otherwise `c`.
3. If `v == c` and `v * c` is divisible by `k`, count the substring.

## Complexity

- **Time:** O(n^2) substrings, O(1) each.
- **Space:** O(1).
