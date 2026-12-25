# 3488. Closest Equal Element Queries

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/closest-equal-element-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular. For each queried index, report the smallest circular distance to a different index holding the same value, or `-1` when that value appears only once.

## Idea

Bucket the indices by value; each bucket is already sorted because we scan left to right. Around a circle, the closest equal element of index `idx[p]` is one of its two neighbours in the bucket: `idx[p - 1]` or `idx[p + 1]`, where the bucket itself wraps around (the last index's next neighbour is the first index). The distance between two indices `i` and `j` on a circle of length `n` is `min(|i - j|, n - |i - j|)`.

Precompute the answer for every index once, then each query is a lookup.

## Steps

1. Map every value to the sorted list of its indices.
2. For a list of size 1 the answer stays `-1`.
3. Otherwise, for each position `p`, take the circular distance to the previous and next entries (with wrap-around) and keep the smaller.
4. Answer the queries from the table.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
