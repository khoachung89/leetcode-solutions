# 824. Goat Latin

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/goat-latin/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rewrite a sentence of space-separated words into a made-up dialect: a word that starts with a vowel keeps its letters, a word that starts with a consonant moves that first letter to its end, every word then gets `ma` appended, and the k-th word (counting from 1) additionally gets k letters `a`.

## Idea

Pure simulation: each word is transformed independently, using only its own letters and its position. The only care points are that vowels are checked in both cases (`A` counts), that a one-letter consonant word stays the same after the move, and that the trailing `a`s grow with the 1-based index.

Building the result with a join (or a string builder) keeps the work linear instead of re-copying a growing string.

## Steps

1. Split the sentence on spaces.
2. For word number `i` (0-based): if it starts with a consonant, move the first letter to the end.
3. Append `ma` and `i + 1` letters `a`.
4. Join the words with single spaces.

## Complexity

- **Time:** O(n + w^2) for a sentence of length n with w words, the second term being the added `a`s.
- **Space:** O(n + w^2) for the output.
