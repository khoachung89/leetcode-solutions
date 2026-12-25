# 705. Design HashSet

**Difficulty:** Easy · **Tags:** Array, Hash Table, Linked List, Design, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/design-hashset/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Implement a set of non-negative integers with `add`, `remove` and `contains`, without using the language's built-in hash set or map.

## Idea

A hash set is an array of buckets plus a hash function that picks a bucket for each key. Here `key % 1009` (a prime) is enough to spread keys evenly. Keys that land in the same bucket are kept together in a small list (separate chaining). With about as many buckets as stored keys, each bucket holds only a few keys, so every operation scans a short list.

## Steps

1. Create 1009 empty buckets.
2. `add(key)`: find the bucket `key % 1009`; append the key if it is not there yet.
3. `remove(key)`: delete the key from its bucket if present.
4. `contains(key)`: report whether the key is in its bucket.

## Complexity

- **Time:** O(1) on average per operation (O(n / 1009) for a bucket scan with n keys stored).
- **Space:** O(B + n), for B buckets and n keys.
