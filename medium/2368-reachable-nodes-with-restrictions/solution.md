# 2368. Reachable Nodes With Restrictions

**Difficulty:** Medium · **Tags:** Array, Hash Table, Tree, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/reachable-nodes-with-restrictions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected tree has `n` nodes and some of them are forbidden (never node 0). Count how many nodes can be reached from node 0 without ever stepping on a forbidden node, node 0 included.

## Idea

This is plain graph reachability with some nodes removed. The neat trick is to mark the forbidden nodes as "already visited" before the search starts: the traversal then never enters them and needs no extra check. Any traversal works (BFS, DFS, or union-find over edges whose ends are both allowed); BFS with an explicit queue avoids recursion depth problems on a long path.

## Steps

1. Build an adjacency list from the edges.
2. Mark every restricted node, and node 0, as blocked.
3. BFS from node 0: pop a node, count it, push each unblocked neighbour and block it.
4. Return the count.

## Complexity

- **Time:** O(n), each node and edge is handled a constant number of times.
- **Space:** O(n) for the adjacency list, the flags and the queue.
