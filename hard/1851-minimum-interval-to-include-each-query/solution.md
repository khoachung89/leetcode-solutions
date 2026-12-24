# 1851. Minimum Interval to Include Each Query

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sweep Line, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-interval-to-include-each-query/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query point, find the shortest closed interval (length counted as `right - left + 1`) that contains it, or -1 if no interval does.

## Idea

Sort the queries and sweep from left to right. An interval becomes a candidate once the sweep passes its left end, and stops being one forever once the sweep passes its right end. Keep the candidates in a min-heap keyed by size. Before answering a query, throw away heap tops that already ended; tops that ended but sit deeper in the heap do no harm, because they are discarded lazily when they surface. The heap top is then the smallest interval containing the point.

## Steps

1. Sort intervals by left end, and query indices by query value.
2. For each query `x` in increasing order:
   - Push every interval with `left <= x` as `(size, right)`.
   - Pop while the top's `right < x`.
   - The answer for this query is the top's size, or -1 if the heap is empty.
3. Write each answer back at the query's original index.

## Complexity

- **Time:** O(n log n + k log k) for n intervals and k queries.
- **Space:** O(n + k).
