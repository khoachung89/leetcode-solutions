# 3093. Longest Common Suffix Queries

**Difficulty:** Hard · **Tags:** Array, String, Trie · [Problem on LeetCode](https://leetcode.com/problems/longest-common-suffix-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query word, pick the container word that shares the longest suffix with it. Among ties prefer the shortest container word, then the one with the smallest index. Return the chosen indices.

## Idea

A common suffix is a common prefix of the reversed strings, so build a trie over the reversed container words. Every trie node is a suffix that some container words end with; store at each node the index of the best word passing through it (shortest, then earliest). The root stands for the empty suffix, so it holds the best word overall.

A query walks down the trie along its reversed characters as far as it can. The deepest node reached is the longest shared suffix, and its stored index already applies the tie rules.

Inserting words in index order and replacing only on a strictly shorter length keeps the earliest index on ties.

## Steps

1. Create the root with best index 0.
2. Insert each container word reversed; at the root and at every node on its path, replace the stored index if this word is strictly shorter. New nodes take the current index.
3. For each query, follow its reversed characters until a child is missing; answer the stored index of the last node.

## Complexity

- **Time:** O(total length of all words).
- **Space:** O(total length of the container words) for the trie.
