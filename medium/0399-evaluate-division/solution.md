# 399. Evaluate Division

**Difficulty:** Medium · **Tags:** Array, String, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Shortest Path, Bellman–Ford Algorithm, Floyd–Warshall Algorithm · [Problem on LeetCode](https://leetcode.com/problems/evaluate-division/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We know several ratios `a / b = v` between named variables. For each query `c / d`, return its value if the known ratios determine it, otherwise `-1.0` (also when a variable was never mentioned).

## Idea

Variables linked by known ratios form groups, and inside one group every variable is a fixed multiple of one representative. A **weighted union-find** stores exactly that: `parent[x]` and `weight[x] = x / parent[x]`. With path compression, `find(x)` returns the root and leaves `weight[x] = x / root`.

- Merging `a / b = v`: with `a = wa · ra` and `b = wb · rb`, attaching `ra` under `rb` needs `ra / rb = v · wb / wa`.
- Query `c / d`: if both are known and share a root, the answer is `(c / root) / (d / root) = weight[c] / weight[d]`.

A graph search (DFS/BFS multiplying edge weights along a path) also works and is equally fine for the small input sizes; union-find answers each query in near constant time.

## Steps

1. For each equation, add unseen variables as their own roots with weight 1.
2. Find both roots; if they differ, link `ra` under `rb` with weight `v · weight[b] / weight[a]`.
3. For each query, return `-1.0` if a variable is unknown or the roots differ, else `weight[c] / weight[d]`.

## Complexity

- **Time:** O((E + Q) · α(V)), near linear.
- **Space:** O(V) for the two maps.

Results are floating point and are compared with a small tolerance.
