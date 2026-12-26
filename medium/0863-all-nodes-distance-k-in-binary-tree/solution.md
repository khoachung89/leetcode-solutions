# 863. All Nodes Distance K in Binary Tree

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a binary tree with distinct values, one of its nodes `target` and a number `k`, list the values of all nodes that are exactly `k` edges away from `target`, in any order.

## Idea

Distance in a tree runs both downwards and upwards: some of the answers sit below `target`, others are reached by going up to an ancestor and then down a different branch. A tree node only knows its children, so first give every node a parent link (a hash map filled by one traversal). Now the tree is simply an undirected graph where each node has up to three neighbours: left, right and parent.

In an undirected graph, "all nodes at distance exactly `k`" is a breadth-first search from `target` stopped after `k` rounds: the frontier after round `k` is the answer. A `seen` set keeps the search from walking back the way it came.

## Steps

1. Traverse the tree with an explicit stack and store `parent[child] = node` (`parent[root] = null`).
2. Start a BFS with `frontier = [target]` and `seen = {target}`.
3. Repeat `k` times: replace the frontier by all unseen left, right and parent neighbours of its nodes, marking them seen.
4. Return the values in the final frontier (empty if the search ran out of nodes).

## Complexity

- **Time:** O(n): each node is visited once in each phase.
- **Space:** O(n) for the parent map, the seen set and the frontier.

LeetCode's `target` is a node of the tree; in our tests it is written as its value and the harness passes the node (`TreeNodeRef`).
