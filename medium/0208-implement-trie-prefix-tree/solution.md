# 208. Implement Trie (Prefix Tree)

**Difficulty:** Medium · **Tags:** Hash Table, String, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a prefix tree for lowercase words with three operations: add a word, check whether an exact word was added, and check whether any added word starts with a given prefix.

## Idea

Store words letter by letter along paths from a shared root: each node has one child per next letter, so words with a common prefix share the nodes of that prefix. Following a string from the root either breaks (nothing starts with it) or ends at a node. That node answers `startsWith` by merely existing; `search` additionally needs a flag saying a word ends exactly there, since "app" can be a path inside "apple" without being a word itself.

## Steps

1. A node holds `children` (letter → node; a 26-slot array in C#) and `isWord`.
2. `insert(word)`: walk from the root, creating missing children; set `isWord` on the last node.
3. `walk(s)`: follow the letters of `s`; return null as soon as a child is missing.
4. `search(word)`: `walk(word)` is not null and has `isWord`.
5. `startsWith(prefix)`: `walk(prefix)` is not null.

## Complexity

- **Time:** O(L) per operation, L = length of the word or prefix.
- **Space:** O(total letters inserted) nodes in the worst case.
