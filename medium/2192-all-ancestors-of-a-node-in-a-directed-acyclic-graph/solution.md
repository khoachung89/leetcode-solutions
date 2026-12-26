# 2192. All Ancestors of a Node in a Directed Acyclic Graph

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/all-ancestors-of-a-node-in-a-directed-acyclic-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a DAG with nodes `0..n-1`, list for every node all the nodes that can reach it along directed edges, each list in ascending order.

## Idea

"`a` is an ancestor of `v`" is the same as "`v` is reachable from `a`". So instead of searching backwards from each node, search **forwards** from each node `a` and append `a` to the list of every node the search reaches. Running the searches for `a = 0, 1, 2, ...` in that order appends ancestors in increasing order, so the lists are already sorted and no sort or set merging is needed. A per-search visited mark keeps each node from being reached twice in one search, so no duplicates appear either.

## Steps

1. Build the forward adjacency list.
2. For each `src` from `0` to `n - 1`, run an iterative DFS from `src`.
3. Whenever the DFS reaches an unvisited node `v` (other than `src`), mark it and append `src` to `result[v]`.
4. Return `result`.

## Complexity

- **Time:** O(n · (n + m)), one graph search per node, where m is the number of edges.
- **Space:** O(n + m) for the graph plus O(n²) for the output in the worst case.
