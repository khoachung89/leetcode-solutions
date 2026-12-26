# 451. Sort Characters By Frequency

**Difficulty:** Medium · **Tags:** Hash Table, String, Sorting, Heap (Priority Queue), Bucket Sort, Counting · [Problem on LeetCode](https://leetcode.com/problems/sort-characters-by-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rearrange a string so that characters appearing more often come first, with all copies of a character kept together. Characters with equal counts may come in any order, so several answers can be correct.

## Idea

First count each character. Then we need the characters ordered by count. A general sort of the distinct characters works, but the counts are small integers bounded by the string length, which is exactly the setting for **bucket sort**: put each character in bucket `count`, then read the buckets from the largest count down and write each character `count` times. This avoids comparisons and runs in linear time.

Because ties may be broken arbitrarily, the tests list every valid output under `accept`.

## Steps

1. Count occurrences of each character with a hash map.
2. Make `len(s) + 1` empty buckets and add each character to `buckets[count]`.
3. For `f` from `len(s)` down to 1, append every character in `buckets[f]` repeated `f` times.
4. Join the pieces.

## Complexity

- **Time:** O(n) (counting, plus `n + 1` buckets, plus writing `n` characters).
- **Space:** O(n) for the buckets and the output.
