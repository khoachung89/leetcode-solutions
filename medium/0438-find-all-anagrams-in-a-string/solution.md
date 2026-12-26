# 438. Find All Anagrams in a String

**Difficulty:** Medium · **Tags:** Hash Table, String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-all-anagrams-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return, in increasing order, every start index in `s` where a substring of length `len(p)` is a rearrangement of `p` (lowercase letters only).

## Idea

Two strings are anagrams exactly when their letter counts are equal. All candidate substrings have the same length, so slide a window of size `len(p)` over `s`: each step adds one letter on the right and removes one on the left. Instead of comparing 26 counts at every step, keep `matched`, the number of letters whose window count equals the needed count. Each add or remove changes one letter's count, so `matched` changes by at most one, and the window is an anagram when `matched == 26`.

## Steps

1. Count `p` into `need`; start `matched` at the number of letters with `need == 0`.
2. For each `right`, add `s[right]` and update `matched` (it becomes equal: +1; it just went past: -1).
3. If the window is longer than `len(p)`, remove `s[right - len(p)]` the same way.
4. When `matched == 26`, record the start `right - len(p) + 1`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1), two arrays of 26 counts.
