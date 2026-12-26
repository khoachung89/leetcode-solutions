# 146. LRU Cache

**Difficulty:** Medium · **Tags:** Hash Table, Linked List, Design, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/lru-cache/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a key-value cache with a fixed capacity. `get` returns a key's value (or -1) and `put` inserts or updates a key; when the cache is full, inserting a new key must first evict the key that was used least recently. Both operations must run in O(1) on average.

## Idea

We need two things at once, and no single structure does both in O(1):

- find an entry by key: a **hash map**;
- keep entries ordered by last use, move any entry to the front, and drop the oldest: a **doubly linked list**, where unlinking a known node and inserting at the front are O(1).

So the map stores key → list node, and the list stores entries from most to least recently used. Two sentinel nodes (head and tail) remove all empty-list special cases.

## Steps

1. `get(key)`: if the key is missing return -1; otherwise unlink its node, put it right after `head`, return its value.
2. `put(key, value)`:
   - If the key exists, update the value and move its node to the front.
   - Otherwise, if the cache is full, remove the node before `tail` from the list and its key from the map; then create a node, store it in the map and put it at the front.

Each node stores its key so that evicting from the list can also delete the map entry.

## Complexity

- **Time:** O(1) average for both operations.
- **Space:** O(capacity).
