# 1967. Number of Strings That Appear as Substrings in Word

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of short strings and one word, count how many of the strings occur somewhere inside the word as a contiguous piece. Duplicates in the list each count.

## Idea

The inputs are tiny (at most 100 patterns, each and the word at most 100 characters), so the built-in substring search of each language is all we need: test every pattern against the word and count the hits. For much larger inputs a multi-pattern automaton (Aho-Corasick) or rolling hashes would avoid re-scanning the word for each pattern.

## Steps

1. Set `count = 0`.
2. For each pattern, if the word contains it, increment `count`.
3. Return `count`.

## Complexity

- **Time:** O(P · |word| · |p|) in the worst case with naive search (P patterns of length |p|), tiny for these limits.
- **Space:** O(1).
