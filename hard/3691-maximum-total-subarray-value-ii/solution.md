# 3691. Maximum Total Subarray Value II

**Difficulty:** Hard · **Tags:** Array, Greedy, Segment Tree, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-subarray-value-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is worth its maximum minus its minimum. Choose exactly `k` different subarrays (different start or end) so that their total worth is as large as possible.

## Idea

With distinct subarrays the answer is simply the sum of the `k` largest worths, but there are O(n^2) subarrays, too many to list.

For a fixed left end `l`, shrinking the right end can only lower the max and raise the min, so the worths of `[l, n-1], [l, n-2], ..., [l, l]` are already sorted from large to small. That gives `n` sorted lists, and the `k` largest items of `n` sorted lists come out of a max-heap that holds the current head of each list: pop the best `(l, r)`, add its worth, and push its successor `(l, r - 1)`.

Each worth needs a range max and range min; sparse tables answer both in O(1) after O(n log n) preprocessing.

## Steps

1. Build sparse tables for range maximum and range minimum.
2. Push `(worth(l, n-1), l, n-1)` for every `l`.
3. Repeat `k` times: pop the largest, add its worth, and if `r > l` push `(worth(l, r-1), l, r-1)`.
4. Return the total (64-bit).

## Complexity

- **Time:** O(n log n + k log n).
- **Space:** O(n log n) for the tables, O(n) for the heap.
