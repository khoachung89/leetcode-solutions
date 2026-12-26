# 1451. Rearrange Words in a Sentence

**Difficulty:** Medium · **Tags:** String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/rearrange-words-in-a-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence of lowercase words separated by single spaces starts with a capital letter. Reorder the words by increasing length, keeping the original order among words of equal length, and return the sentence with only its first letter capitalized.

## Idea

"Keep the original order for ties" is exactly what a **stable** sort does, so sort the words by length with a stable sort (Python's `sort`, JavaScript's `Array.prototype.sort`, LINQ's `OrderBy`). Lowercase everything first so the old first word loses its capital, then capitalize the first letter of the result.

## Steps

1. Lowercase the text and split it on spaces.
2. Stable-sort the words by length.
3. Join them with single spaces.
4. Uppercase the first character and return.

## Complexity

- **Time:** O(n log n) for the sort (n = number of words), plus O(L) for the text.
- **Space:** O(L).
