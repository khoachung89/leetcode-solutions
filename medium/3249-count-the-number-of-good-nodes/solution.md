# 3249. Count the Number of Good Nodes

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-good-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree rooted at node 0, a node is good when all of its children's subtrees have the same size. Count the good nodes (leaves count).

## Idea

One post-order pass computes every subtree size. While adding a child's size to its parent, compare it with the size of the first child seen for that parent; any mismatch marks the parent as not good.

## Steps

1. Build the adjacency list and an iterative DFS order from node 0 with parent links.
2. Walk the order backwards so children come before parents.
3. Add each node's size to its parent and compare it with the parent's first child size.
4. Count the nodes still marked good.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
