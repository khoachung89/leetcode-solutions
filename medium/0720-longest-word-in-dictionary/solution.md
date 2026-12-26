# 720. Longest Word in Dictionary

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie, Sorting · [Problem on LeetCode](https://leetcode.com/problems/longest-word-in-dictionary/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a list of words, find the longest word that can be built one letter at a time, where every prefix along the way is also in the list. Ties go to the alphabetically smallest word; return an empty string if no word qualifies.

## Idea

A word is buildable exactly when the word without its last letter is buildable (the empty word counts as buildable). If we process words from short to long, the shorter prefix has always been decided before the longer word. Sorting by length and then alphabetically also settles ties: the first buildable word of each new length is the smallest one.

## Steps

1. Sort the words by length, then alphabetically.
2. Keep a set `built` that starts with the empty string.
3. For each word, if `word[:-1]` is in `built`, add the word to `built`; if it is longer than the best so far, it becomes the best.
4. Return the best word.

## Complexity

- **Time:** O(S log n) for the sort plus O(S) for the slices and lookups, where S is the total length of the words
- **Space:** O(S) for the set
