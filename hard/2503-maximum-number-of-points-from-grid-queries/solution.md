# 2503. Maximum Number of Points From Grid Queries

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Breadth-First Search, Union-Find, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query value `q`, start at the top-left cell and move between side-adjacent cells, entering only cells whose value is strictly below `q`. The score for that query is how many distinct cells can be reached this way (zero if the start cell itself is too large).

## Idea

The set of reachable cells only grows as `q` grows. So answer the queries in increasing order and keep one flood fill alive between them. The frontier of the fill (cells adjacent to the region but not yet entered) goes into a min-heap keyed by cell value: the region can absorb the frontier's smallest cell exactly when that value is below `q`. Each cell enters and leaves the heap once over all queries.

## Steps

1. Sort the query indices by query value.
2. Push the start cell into a min-heap and mark it seen.
3. For each query `q` in sorted order: while the heap's smallest value is below `q`, pop it, count it, and push its unseen neighbours (marking them seen).
4. The running count is the answer for that query; write it at the query's original index.

## Complexity

- **Time:** O(m·n·log(m·n) + k log k) for `k` queries.
- **Space:** O(m·n) for the heap and the seen marks.
