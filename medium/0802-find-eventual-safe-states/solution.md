# 802. Find Eventual Safe States

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-eventual-safe-states/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed graph, a node is safe when every walk that starts from it ends at a node with no outgoing edges. Return all safe nodes in increasing order.

## Idea

Terminal nodes are safe. A node becomes safe once **all** of its outgoing edges point to safe nodes. That is exactly Kahn's topological sort run on the reversed graph: count each node's remaining unsafe out-edges, start from the nodes whose count is zero, and every time a node is confirmed safe, decrement the count of each of its predecessors. Nodes on a cycle, or that can reach one, never reach zero.

## Steps

1. Record each node's out-degree and build the reversed adjacency list (`preds`).
2. Push all nodes with out-degree 0 into a queue.
3. Pop a node, mark it safe, and decrement the out-degree of each predecessor; push any predecessor that reaches 0.
4. Return the marked nodes in index order.

## Complexity

- **Time:** O(V + E).
- **Space:** O(V + E) for the reversed graph.
