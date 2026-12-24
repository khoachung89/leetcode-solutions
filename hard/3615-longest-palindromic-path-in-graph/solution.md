# 3615. Longest Palindromic Path in Graph

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/longest-palindromic-path-in-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected graph has at most 14 nodes, each labelled with a lowercase letter. Over all simple paths (no repeated node, any start), find the most nodes a path can have while its labels, read in order, form a palindrome.

## Idea

A palindrome is best built **from the middle outwards**: its centre is one node (odd length) or one edge whose two ends share a letter (even length), and each extension adds one node at each end with equal letters. So a partial answer is fully described by

- the two current ends `u` and `v` (unordered, so keep `u <= v`), and
- the set of nodes already used, as a bitmask (needed so the path stays simple).

From state `(mask, u, v)` try every unused neighbour `a` of `u` and every unused neighbour `b` of `v` with `b != a` and the same label; the new state is `(mask | a | b, a, b)`. Its length is the number of bits in the mask. With `n <= 14` there are at most `2^14 · 14 · 14 ≈ 3.2` million states, each visited once thanks to a `seen` table.

To make the inner loop cheap, precompute for every node a bitmask of its neighbours **per letter**; then the matching `b`s for a chosen `a` are one AND away. The search also stops early once a path through all `n` nodes is found.

## Steps

1. Build adjacency lists and the per-letter neighbour masks.
2. Seed the search with every single node (length 1) and every edge with equal labels (length 2).
3. Pop states, update the best length, and push every unseen extension.
4. Return the best length.

## Complexity

- **Time:** O(2^n · n² · n) in the worst case (states times choices of `a`, plus the matching `b`s).
- **Space:** O(2^n · n²) for the `seen` table.
