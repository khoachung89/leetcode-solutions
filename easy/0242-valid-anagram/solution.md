# 242. Valid Anagram

**Difficulty:** Easy · **Tags:** Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/valid-anagram/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two lowercase strings, decide whether one is a rearrangement of the other, that is, both use exactly the same letters the same number of times.

## Idea

Order does not matter, only how many times each letter occurs. Sorting both strings and comparing works in O(n log n). Counting is linear: keep one counter per letter, add one for each letter of `s` and subtract one for each letter of `t`. The strings are anagrams exactly when every counter ends at zero. Strings of different lengths can be rejected immediately.

With only 26 lowercase letters, a fixed array is the simplest counter. For arbitrary Unicode text, the same idea works with a hash map keyed by character (careful with characters made of several code units).

## Steps

1. If the lengths differ, return false.
2. For each index `i`, increment the counter for `s[i]` and decrement the one for `t[i]`.
3. Return whether every counter is zero.

## Complexity

- **Time:** O(n).
- **Space:** O(1), a fixed array of 26 counters.
