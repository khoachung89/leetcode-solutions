# 432. All O`one Data Structure

**Difficulty:** Hard · **Tags:** Hash Table, Linked List, Design, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/all-oone-data-structure/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a counter of string keys that supports increment, decrement (a key reaching zero disappears), and returning any key with the largest count and any key with the smallest count, all in O(1) average time. When the structure is empty both queries return an empty string.

## Idea

Counts only ever change by one, so a key moves only to the neighbouring count. Keep a doubly linked list of **buckets**, one per count that currently exists, sorted by count, each holding the set of keys with that count. A hash map points each key at its bucket. Increment moves a key to the next bucket (creating it right after the current one if count + 1 is missing); decrement moves it to the previous bucket the same way. Empty buckets are unlinked. The smallest count is the first bucket and the largest is the last, so both queries are O(1).

## Steps

1. Use sentinel `head` and `tail` buckets; `where[key]` is the key's bucket.
2. `inc(key)`: let `cur` be its bucket (or `head` for a new key, which acts like count 0). If `cur.next` does not have count `cur.count + 1`, insert such a bucket after `cur`. Move the key there and unlink `cur` if it became empty.
3. `dec(key)`: if its count is 1, drop it from the map; otherwise move it to a bucket with `count - 1` right before `cur`, creating it if needed. Unlink `cur` if empty.
4. `getMaxKey` returns any key of `tail.prev`, `getMinKey` any key of `head.next`, or `""` when the list is empty.

## Complexity

- **Time:** O(1) average per operation (hash map and set operations).
- **Space:** O(number of keys).
