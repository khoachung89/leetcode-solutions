# 839. Similar String Groups

**Difficulty:** Hard · **Tags:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/similar-string-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All given words are anagrams of each other. Two words are "similar" if they are equal or one swap of two letters turns one into the other. Words linked by a chain of similar pairs form a group; count the groups.

## Idea

Treat each word as a node and draw an edge between similar words; the answer is the number of connected components. Similarity is cheap to test: because the words are anagrams, they are similar exactly when they differ in 0 or 2 positions (two differing positions in anagrams must hold the same two letters crossed). With at most a few hundred words, checking every pair is fine, and union-find merges components as edges are found. Skipping the comparison when two words already share a root saves work.

## Steps

1. Start with every word as its own set; `groups = n`.
2. For every pair `i < j`: if their roots differ and the words differ in exactly 0 or 2 positions, union the sets and decrease `groups`.
3. Return `groups`.

## Complexity

- **Time:** O(n^2 * m), where `m` is the word length (union-find operations are nearly constant).
- **Space:** O(n) for the parent array.
