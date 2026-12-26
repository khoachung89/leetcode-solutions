# 1202. Smallest String With Swaps

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting · [Problem on LeetCode](https://leetcode.com/problems/smallest-string-with-swaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string and a list of index pairs whose characters may be swapped any number of times, return the lexicographically smallest string reachable.

## Idea

Treat indices as graph nodes and pairs as edges. Swaps along edges compose, so inside one connected component the characters can be arranged in **any** order (adjacent swaps generate every permutation). Components cannot exchange characters. So the best string puts each component's letters in sorted order onto that component's positions, also in increasing order.

## Steps

1. Union-find over `0..n-1`; union the two ends of every pair.
2. Group indices by their root. Scanning `i` from left to right keeps each group's indices sorted.
3. For each group, sort its characters and write them back to its indices in order.
4. Join the result.

## Complexity

- **Time:** O(n log n + m·α(n)) for `m` pairs: union-find is near-linear, the sorting dominates.
- **Space:** O(n) for the parent array, groups and result.
