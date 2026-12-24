# 1032. Stream of Characters

**Difficulty:** Hard · **Tags:** Array, String, Design, Trie, Data Stream, Aho–Corasick Algorithm · [Problem on LeetCode](https://leetcode.com/problems/stream-of-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a `StreamChecker` from a list of words. Letters then arrive one at a time; after each letter, report whether some word is a suffix of everything received so far.

## Idea

A match must end at the newest letter, so read the stream backwards. Store every word reversed in a trie. On each query, walk the trie starting from the newest letter and going back in time; if we reach a node where a reversed word ends, some word is a suffix. The walk stops as soon as the path breaks, and it never needs more letters than the longest word, so only that many recent letters must be kept (in a bounded buffer, or a growing list read only at its end).

## Steps

1. Constructor: insert each word reversed into a trie, marking the node where it ends. Remember the longest word length `W`.
2. `query(letter)`: append the letter to the stream.
3. Starting at the trie root, follow the letters from newest to oldest, at most `W` of them.
   - If a child is missing, return `false`.
   - If the node marks the end of a word, return `true`.
4. If the walk runs out of letters, return `false`.

## Complexity

- **Time:** O(total length of the words) to build; O(W) per query.
- **Space:** O(total length of the words) for the trie, plus the stream buffer (O(W) in Python, the number of queries in the other versions).
