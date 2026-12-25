# 706. Design HashMap

**Difficulty:** Easy · **Tags:** Array, Hash Table, Linked List, Design, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/design-hashmap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Implement a map from non-negative integer keys to integer values with `put` (insert or overwrite), `get` (value or `-1` when missing) and `remove`, without the built-in hash table types.

## Idea

The same structure as a hash set (problem 705), but each bucket entry carries a value next to its key. The hash `key % 1009` picks the bucket; the bucket is a short list of `[key, value]` pairs searched linearly. `put` must check for an existing key first so that it overwrites instead of adding a duplicate.

## Steps

1. Create 1009 empty buckets.
2. `put(key, value)`: scan the key's bucket; if the key is there, overwrite its value, otherwise append the pair.
3. `get(key)`: scan the bucket and return the stored value, or `-1`.
4. `remove(key)`: find the pair and delete it (swap with the last entry and pop).

## Complexity

- **Time:** O(1) on average per operation.
- **Space:** O(B + n), for B buckets and n stored pairs.
