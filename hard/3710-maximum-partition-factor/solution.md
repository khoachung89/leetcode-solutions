# 3710. Maximum Partition Factor

**Difficulty:** Hard · **Tags:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-partition-factor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a set of 2D points into two non-empty groups. The quality of a split is the smallest Manhattan distance between two points of the same group. Return the best possible quality; with exactly two points (two single-point groups) the answer is defined as `0`.

## Idea

"Maximise a minimum" suggests asking a yes/no question instead: can we reach quality at least `d`? That means every pair of points closer than `d` must be in **different** groups. Put an edge between every such pair: the question becomes "is this graph bipartite?", which a DFS 2-colouring answers in O(n²).

If `d` works, every smaller `d` works too (fewer edges), so binary search. The answer is always one of the pairwise distances, so search over the sorted distinct distances; the smallest one is always feasible because no pair is closer than it. When at least three points exist the colouring can always be made with both groups non-empty (moving a point to an empty group never creates a close pair), so the bipartite test is the whole check.

## Steps

1. If there are two points, return 0.
2. Compute all pairwise Manhattan distances and sort the distinct values.
3. Binary search for the largest candidate `d` such that the graph "distance < d" is bipartite (DFS colouring over the distance matrix).
4. Return that candidate.

## Complexity

- **Time:** O(n² log n): O(n²) per check and O(log n²) checks (plus sorting the O(n²) distances).
- **Space:** O(n²) for the distance matrix.
