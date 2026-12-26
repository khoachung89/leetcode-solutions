# 1048. Longest String Chain

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, String, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/longest-string-chain/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word is a predecessor of another if inserting exactly one letter somewhere turns it into the other. Given a list of words, return the length of the longest sequence where each word is a predecessor of the next.

## Idea

Look at the chain backwards: the predecessors of a word `w` are exactly the words obtained by deleting one of its letters, and there are only `len(w)` of them. If words are processed from shortest to longest, every predecessor of `w` has already been processed, so `chain[w] = 1 + max(chain[w with one letter removed])` over the deletions that are in the list.

## Steps

1. Sort the words by length.
2. For each word `w`, start with `length = 1`; for each position `i`, form `w` without letter `i` and, if it is in the map, update `length = max(length, chain[prev] + 1)`.
3. Store `chain[w] = length` and keep the overall maximum.
4. Return the maximum.

## Complexity

- **Time:** O(n log n + n * L^2), where L is the maximum word length (L deletions, each building a string of length L).
- **Space:** O(n * L) for the map.
