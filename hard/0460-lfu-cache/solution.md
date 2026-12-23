# 460. LFU Cache

**Difficulty:** Hard · **Tags:** Hash Table, Linked List, Design, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/lfu-cache/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a key-value cache with a fixed capacity where `get` and `put` run in O(1) on average. When a new key arrives and the cache is full, evict the key used the **fewest** times; among keys tied on that count, evict the one whose last use is oldest. Both `get` and `put` (on an existing key) count as a use.

## Idea

This is LRU Cache (146) with one more level. Group keys by their use count; inside each group keep them in recency order, exactly like the LRU list. Then:

- a map `key -> (value, count)` finds an entry in O(1);
- a map `count -> ordered group of keys` (an `OrderedDict` in Python, an insertion-ordered `Set` in JavaScript/TypeScript, a `LinkedList` with stored nodes in C#) lets us move a key out of its group and append it to the next group in O(1);
- `minFreq`, the smallest count present, tells us which group to evict from without searching.

`minFreq` is cheap to maintain. A use moves one key from count `f` to `f + 1`; `minFreq` changes only if that key was the last one at `f == minFreq`, and then it becomes `f + 1`. Inserting a new key sets `minFreq = 1`. Eviction happens just before such an insert, so `minFreq` never has to be recomputed from scratch.

## Steps

1. `touch(key)`: remove the key from group `f`; if the group is now empty, drop it and, if `f == minFreq`, set `minFreq = f + 1`; append the key to group `f + 1` and store the new count.
2. `get(key)`: return -1 if missing; otherwise `touch` it and return its value.
3. `put(key, value)`: with capacity 0 do nothing. If the key exists, update its value and `touch` it. Otherwise, if the cache is full, remove the first (oldest) key of group `minFreq` from that group and from the key map; then insert the key with count 1 at the end of group 1 and set `minFreq = 1`.

## Complexity

- **Time:** O(1) average per operation.
- **Space:** O(capacity).
