# 532. K-diff Pairs in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/k-diff-pairs-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the number of *distinct* value pairs `(a, b)` taken from two different positions of the array whose absolute difference is exactly `k`. A pair is identified by its values, so repeats of the same pair count once.

## Idea

Because pairs are counted by value, only the set of distinct values (and how often each appears) matters. Name each pair by its smaller value `x`; the larger one is then `x + k`.

- If `k > 0`, a distinct `x` makes a pair exactly when `x + k` is also present. Looking at each distinct value once counts every pair once.
- If `k == 0`, the pair is `(x, x)`, which needs `x` to appear at least twice.

A frequency map answers both questions in O(1) per value.

## Steps

1. Build a map from value to count.
2. If `k == 0`, count the values with count at least 2.
3. Otherwise, count the distinct values `x` for which `x + k` is in the map.

## Complexity

- **Time:** O(n) to build the map and scan its keys.
- **Space:** O(n) for the map.
