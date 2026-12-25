# 3597. Partition String

**Difficulty:** Medium · **Tags:** Hash Table, String, Trie, Simulation · [Problem on LeetCode](https://leetcode.com/problems/partition-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string from left to right: grow the current piece one character at a time and close it as soon as it differs from every piece closed before. A leftover piece at the end that was already seen is dropped. Return the closed pieces in order.

## Idea

A hash set of strings works, but each lookup rehashes the growing piece. A **trie** of the closed pieces makes every step O(1): walk down the trie with the current piece. If the next character's child exists, the piece is still a known one (or a prefix of one), so keep going. If it does not exist, the piece is new: create that one node, which records the piece, emit it, and restart from the root.

## Steps

1. Start at the trie root with `start = 0`.
2. For each character: follow the child if present; otherwise create it, output `s[start..i]`, set `start = i + 1` and return to the root.
3. Return the outputs (the trailing piece, if any, is already known and is dropped).

## Complexity

- **Time:** O(n) trie steps plus the output length.
- **Space:** O(n) trie nodes.
