# 3035. Maximum Palindromes After Operations

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-palindromes-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters may be swapped freely between any positions of any words (word lengths stay fixed). Find the largest number of words that can be palindromes at the same time.

## Idea

Since swaps are unlimited, only the multiset of all letters matters. A word of length `L` needs `L // 2` mirrored pairs of equal letters; if `L` is odd its middle can be any letter, and there is always one left over (the total letter count covers every position). So the resource is the number of pairs `P = Σ count(c) // 2`. To make as many words as possible, spend pairs on the cheapest words first: sort by length and take words while `P` lasts.

## Steps

1. Count every letter over all words; `P = Σ count // 2`.
2. Sort word lengths ascending.
3. For each length, if `L // 2 ≤ P`, subtract it and count the word; otherwise stop.

## Complexity

- **Time:** O(total letters + n log n).
- **Space:** O(n) for the lengths.
