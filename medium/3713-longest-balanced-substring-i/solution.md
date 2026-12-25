# 3713. Longest Balanced Substring I

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-balanced-substring-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A substring is balanced when all the distinct letters in it occur the same number of times. Return the length of the longest balanced substring of a lowercase string (length up to about a thousand).

## Idea

With `n` around a thousand, checking every substring is affordable as long as each check is O(1). Fix the start `i` and extend the end `j` one letter at a time, keeping the letter counts, the number of distinct letters and the largest count. The substring is balanced exactly when `largest * distinct == length`: the length is the sum of the counts, each count is at most `largest`, so equality forces every count to equal `largest`.

## Steps

1. For every start `i`, reset the counts, `distinct = 0` and `top = 0`.
2. For every end `j >= i`, update the count of `s[j]`, `distinct` and `top`.
3. If `top * distinct == j - i + 1`, update the answer with the length.

## Complexity

- **Time:** O(n²)
- **Space:** O(1) (26 counters).
