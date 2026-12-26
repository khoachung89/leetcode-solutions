# 677. Map Sum Pairs

**Difficulty:** Medium · **Tags:** Hash Table, String, Design, Trie · [Problem on LeetCode](https://leetcode.com/problems/map-sum-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep a map from string keys to integer values, where inserting an existing key replaces its value, and answer queries for the total value of all keys that start with a given prefix.

## Idea

In a trie, the keys that start with a prefix are exactly the keys below the prefix's node. So let every node store the sum of the values of all keys passing through it; a query just walks the prefix and reads that one number.

Overwriting is the only subtle part: when a key's value changes from `old` to `new`, every node on its path must change by `delta = new - old`, not by `new`. A side hash map remembers each key's current value to compute `delta` (it is `new` for a fresh key).

## Steps

1. Keep `values` (key to current value) and a trie whose nodes hold `total`.
2. `insert(key, val)`: `delta = val - values.get(key, 0)`; store `values[key] = val`; walk `key` in the trie, creating nodes as needed, adding `delta` to each node's `total`.
3. `sum(prefix)`: walk `prefix`; if a letter is missing return 0, else return the last node's `total`.

## Complexity

- **Time:** O(L) per `insert` and per `sum`, for a key or prefix of length L.
- **Space:** O(total length of the keys) for the trie and the map.
