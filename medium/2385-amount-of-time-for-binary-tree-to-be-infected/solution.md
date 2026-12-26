# 2385. Amount of Time for Binary Tree to Be Infected

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An infection starts at the node holding value `start` in a binary tree with distinct values and spreads each minute to every node adjacent to an infected one (children and parent). Report how many minutes it takes to reach every node.

## Idea

The spread is a breadth-first search, and the answer is the distance from the start node to the farthest node. The only obstacle is that tree nodes do not know their parent, while the infection also travels upward. One traversal that records every node's parent turns the tree into an undirected graph with at most three neighbours per node; a level-by-level BFS from the start node then counts the minutes.

## Steps

1. Traverse the tree (iterative DFS), storing `parent[child] = node` and remembering the node whose value is `start`.
2. BFS from that node, marking visited nodes; neighbours are left child, right child and parent.
3. Count the BFS levels after the first; that count is the answer.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the parent map, the visited set and the queue.
