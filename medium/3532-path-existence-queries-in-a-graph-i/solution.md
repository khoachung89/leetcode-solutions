# 3532. Path Existence Queries in a Graph I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/path-existence-queries-in-a-graph-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Node `i` carries the value `nums[i]`, and the values are sorted in non-decreasing order. Two nodes are joined by an edge when their values differ by at most `maxDiff`. For each query `(u, v)`, report whether the two nodes are connected.

## Idea

Building the graph explicitly could take O(n^2) edges. But with sorted values, connectivity only depends on neighbours: if `nums[i] - nums[i-1] <= maxDiff`, nodes `i-1` and `i` are joined; if the gap is larger, then no edge can cross it at all, because every pair across the gap differs by even more. So the components are exactly the maximal runs of the array with small consecutive gaps. Label them in one pass and each query is a comparison of labels.

## Steps

1. `comp[0] = 0`; for `i >= 1`, `comp[i] = comp[i-1] + 1` if `nums[i] - nums[i-1] > maxDiff`, otherwise `comp[i-1]`.
2. Answer each query with `comp[u] == comp[v]`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
