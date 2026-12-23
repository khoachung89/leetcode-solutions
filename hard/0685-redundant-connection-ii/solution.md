# 685. Redundant Connection II

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/redundant-connection-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rooted tree had one extra directed edge added. Return an edge whose removal turns the graph back into a rooted tree; if several work, return the one that appears last in the input.

## Idea

The extra edge breaks the tree in one of two ways (or both): some node gets **two parents**, or the edges form a **directed cycle**. If a node has two parents, the answer is one of its two incoming edges. Drop the later one and check the rest with union-find: if a cycle still remains, the earlier edge was the culprit; otherwise the later one was. With no two-parent node, the answer is simply the edge that closes the cycle.

## Steps

1. Scan the edges, recording each node's parent. When a node already has a parent, call the older edge `first` and the new one `second`.
2. Run union-find over all edges except `second`.
3. If an edge joins two nodes already in the same set (a cycle):
   - return `first` if it exists (removing `second` did not help, so `first` must go);
   - otherwise return this edge (the last edge that closes the cycle).
4. If no cycle appears, return `second`.

## Complexity

- **Time:** O(n · α(n)), essentially linear.
- **Space:** O(n) for the parent and union-find arrays.
