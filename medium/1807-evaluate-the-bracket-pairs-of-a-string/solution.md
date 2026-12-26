# 1807. Evaluate the Bracket Pairs of a String

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string contains keys wrapped in round brackets (never nested). Replace each bracketed key with its value from a list of key-value pairs, or with `?` when the key is unknown, and return the result.

## Idea

Put the pairs in a hash map, then scan the string once, copying ordinary characters and, at each `(`, jumping to the matching `)` and appending the looked-up value. Building the answer in a list or string builder keeps the scan linear.

## Steps

1. Build `known` from `knowledge`.
2. Walk `s` with index `i`. On `(`, find the next `)` at `j`, append `known[s[i+1..j-1]]` or `?`, and set `i = j + 1`.
3. Otherwise append `s[i]` and move on.
4. Join the pieces.

## Complexity

- **Time:** O(|s| + total length of knowledge).
- **Space:** O(|s| + total length of knowledge).
