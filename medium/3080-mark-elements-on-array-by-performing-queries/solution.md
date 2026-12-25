# 3080. Mark Elements on Array by Performing Queries

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All elements start unmarked. Each query `[index, k]` marks `nums[index]` (if not marked yet) and then marks the `k` smallest still-unmarked elements, smaller index first on ties. After each query, report the sum of the elements that are still unmarked.

## Idea

The order in which "smallest unmarked" elements are taken never changes: it is the order of indexes sorted by `(value, index)`. So sort once and keep a pointer into that order. Each query moves the pointer forward, skipping indexes that were already marked directly by an earlier query. The pointer only moves forward, so all queries together cost O(n) pointer steps. Keep the unmarked sum and subtract each value the moment it gets marked.

## Steps

1. Sort the indexes by `(nums[i], i)`; set `unmarked = sum(nums)` and `ptr = 0`.
2. For each query, mark `index` if needed and subtract its value.
3. While `k > 0` and the pointer is not at the end, take `order[ptr++]`; if it is unmarked, mark it, subtract it and decrease `k`.
4. Append the current `unmarked` sum.

## Complexity

- **Time:** O(n log n + m) for the sort and the queries (the pointer moves at most `n` times overall).
- **Space:** O(n) for the order and the marks.
