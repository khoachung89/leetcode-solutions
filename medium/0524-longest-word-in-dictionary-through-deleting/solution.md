# 524. Longest Word in Dictionary through Deleting

**Difficulty:** Medium · **Tags:** Array, Two Pointers, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the dictionary words that can be formed by deleting some characters of `s`, return the longest; break ties by the alphabetically smallest; return an empty string if none can be formed.

## Idea

"Formed by deleting characters" means "is a subsequence of `s`", which a two-pointer scan checks in O(|s|). Instead of sorting the dictionary, keep a running best and compare each word with it using the ordering (longer first, then alphabetically smaller). Running the subsequence check only for words that would beat the current best saves work.

## Steps

1. `best = ""`.
2. For each word: if it is longer than `best`, or equally long and smaller, check whether it is a subsequence of `s`.
3. If it is, make it the new `best`.
4. Return `best`.

## Complexity

- **Time:** O(d · (|s| + L)) for d words of length up to L (the comparison is O(L)).
- **Space:** O(1) extra (besides the answer).
