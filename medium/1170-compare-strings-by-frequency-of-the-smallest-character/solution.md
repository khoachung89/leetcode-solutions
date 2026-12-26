# 1170. Compare Strings by Frequency of the Smallest Character

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Define `f(s)` as how many times the alphabetically smallest letter of `s` occurs in `s`. For every query string, count the words whose `f` value is strictly larger than the query's `f` value.

## Idea

Each `f` value is a small integer (strings are at most 10 characters, so `f` is between 1 and 10). Instead of comparing every query with every word, bucket the words by `f` and precompute, for each value `v`, how many words have `f` greater than `v`. Every query is then a single array lookup. (Sorting the word values and binary searching works too, but the value range is so small that a counting array is simpler.)

## Steps

1. Compute `f` in one pass: track the smallest letter seen so far and how often it appeared.
2. Count words per `f` value in `cnt[0..11]`.
3. Build suffix sums: `greater[v] = greater[v + 1] + cnt[v + 1]`, going from high `v` down.
4. For each query answer `greater[f(query)]`.

## Complexity

- **Time:** O(total length of queries and words); the bucket array has constant size.
- **Space:** O(1) besides the output.
