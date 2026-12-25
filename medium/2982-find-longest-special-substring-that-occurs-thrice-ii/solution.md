# 2982. Find Longest Special Substring That Occurs Thrice II

**Difficulty:** Medium · **Tags:** Hash Table, String, Binary Search, Sliding Window, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same task as problem 2981 with a much longer string: the length of the longest one-letter substring that occurs at least three times, or -1.

## Idea

The run-based argument from 2981 already runs in linear time, so it carries over unchanged. Every special substring sits inside a run of a single letter, and for each letter only the three longest runs `a ≥ b ≥ c` can matter:

- one run gives three copies of length `a - 2`;
- two runs give `min(a - 1, b)`;
- three runs give `c`.

A binary search on the length with a sliding count also works in O(n log n), but the formula is simpler.

## Steps

1. Split `s` into maximal runs of equal letters.
2. Keep the top three run lengths per letter.
3. Take `max(a - 2, min(a - 1, b), c)` per letter and the maximum over letters.
4. Return it, or -1 if it is 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
