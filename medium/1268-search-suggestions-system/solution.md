# 1268. Search Suggestions System

**Difficulty:** Medium · **Tags:** Array, String, Binary Search, Trie, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/search-suggestions-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

As a search word is typed one letter at a time, list after each letter up to three product names that start with what has been typed so far, picking the alphabetically smallest ones. Return one list per typed letter.

## Idea

Sort the products once. In sorted order, all words that share a prefix form one contiguous block, and the block begins at the first word that is `>=` the prefix (its lower bound). The three suggestions are simply the first three words of that block, so after each letter we binary-search the lower bound and look at no more than three words.

Each new prefix extends the old one, so it sorts at or after it: its block can only begin at or after the previous start. Starting the next search there keeps the bound monotone (it is still correct to search the whole array).

A trie that keeps the three smallest words at each node works too, but sorting plus binary search is shorter and uses no extra structure. Compare strings by character code (ordinal), not by locale.

## Steps

1. Sort `products`.
2. For each letter, extend `prefix` and find `start`, the lower bound of `prefix`, searching from the previous `start`.
3. Take the words at `start`, `start + 1`, `start + 2` while they exist and start with `prefix`.
4. Append that group (possibly empty) to the result.

## Complexity

- **Time:** O(n log n · L) to sort, plus O(m · (log n + 1) · L) for the `m` searches, where L is the word length used in comparisons.
- **Space:** O(n) for the sorted copy (output not counted).
