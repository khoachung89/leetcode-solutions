# 792. Number of Matching Subsequences

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Binary Search, Dynamic Programming, Trie, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-matching-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string `s` and a list of words, count how many words can be obtained from `s` by deleting some of its characters without reordering the rest (duplicates in the list count separately).

## Idea

Checking each word on its own rescans `s` every time: O(|s| · number of words). Instead scan `s` once and advance all words together. Greedy matching is optimal for a subsequence, so each word only needs to know which letter it is waiting for next. Keep 26 buckets of `(word, position)` pairs keyed by that letter. When `s` shows letter `c`, empty bucket `c`: every word in it advances by one and moves to the bucket of its new next letter, or is counted if it has just finished. Each word moves at most once per letter it contains.

## Steps

1. Put every word into the bucket of its first letter with position 0.
2. For each character `c` of `s`, take bucket `c` and replace it with an empty one (a word may need `c` again, but only at a later character of `s`).
3. For each `(i, pos)` taken: increase `pos`; if it equals the word's length count the word, otherwise add it to the bucket of `words[i][pos]`.
4. Return the count.

## Complexity

- **Time:** O(|s| + total length of the words).
- **Space:** O(number of words) for the buckets.
