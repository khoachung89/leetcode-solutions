# 111. Minimum Depth of Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-depth-of-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return how many nodes lie on the shortest path from the root down to a leaf (a node with no children). An empty tree has depth 0.

## Idea

The trap is to mirror maximum depth with `1 + min(left, right)`. A node with only one child is not a leaf, so its missing side must not count as depth 0. In `[1, 2]` the answer is 2, not 1.

Breadth-first search sidesteps the trap and is also faster in practice: it visits the tree level by level, so the first leaf it reaches is by definition the closest one, and it can stop right there without exploring deeper branches.

## Steps

1. If the tree is empty, return 0.
2. Put the root in a queue with depth 1.
3. Process the queue one level at a time. For each node, if it has no children return the current depth; otherwise enqueue its children.
4. After a level is done, increase the depth.

## Complexity

- **Time:** O(n) in the worst case, but BFS stops at the first leaf, so it often visits far fewer nodes.
- **Space:** O(w), where w is the widest level kept in the queue.
