# 692. Top K Frequent Words

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Trie, Sorting, Heap (Priority Queue), Bucket Sort, Counting · [Problem on LeetCode](https://leetcode.com/problems/top-k-frequent-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the `k` words that occur most often in a list, ordered from most to least frequent; words with the same count are ordered alphabetically.

## Idea

Count occurrences with a hash map, then sort the distinct words by the key `(count descending, word ascending)` and take the first `k`. The whole difficulty is the tie rule, which a two-part sort key handles directly. Compare words by plain character codes (ordinal), not by a locale-aware comparison.

A heap of size `k` with the same ordering gives O(m log k) when `k` is much smaller than the number of distinct words `m`, but sorting is simpler and fast enough here.

## Steps

1. Count every word in a map.
2. Sort the distinct words by higher count first, then alphabetical order.
3. Return the first `k` of them.

## Complexity

- **Time:** O(n + m log m), n words in total, m distinct words.
- **Space:** O(m) for the map and the sorted list.
