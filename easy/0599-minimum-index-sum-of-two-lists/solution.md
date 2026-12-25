# 599. Minimum Index Sum of Two Lists

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/minimum-index-sum-of-two-lists/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lists of distinct strings share at least one string. Among the shared strings, return every one whose position in the first list plus its position in the second list is as small as possible (any order).

## Idea

Comparing every pair of strings is O(m · n). Instead, remember where each string of the first list sits in a hash map; then walk the second list and, for each shared string, the index sum is known in O(1). Keep the best sum seen so far: a strictly smaller sum replaces the answer list, an equal sum joins it.

## Steps

1. Map each string of `list1` to its index.
2. Walk `list2` with index `j`; skip strings not in the map; let `i` be the map's index.
3. If `i + j < best`, set `best = i + j` and the answer to just this string; if equal, append it.
4. Return the answer list.

## Complexity

- **Time:** O(m + n) map operations (each costs the string's length to hash).
- **Space:** O(m) for the map.
