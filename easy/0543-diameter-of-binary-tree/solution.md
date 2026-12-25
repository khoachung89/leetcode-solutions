# 543. Diameter of Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/diameter-of-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the number of edges on the longest path between any two nodes of a binary tree. The path does not have to pass through the root.

## Idea

Every path in a tree has a single highest node, where it "bends": it goes down into the left subtree on one side and into the right subtree on the other (either side may be empty). The longest path bending at a node therefore has length

`depth(left child) + depth(right child)`,

where `depth` counts the nodes on the longest downward path (0 for an empty child). So the diameter is the maximum of that sum over all nodes.

Both quantities come from the children, so a **post-order** traversal computes them in one pass: at each node, read the children's depths, update the best answer, and store `1 + max(left, right)` as this node's depth.

The traversal uses an explicit stack (each node is pushed once to expand its children and once to finish it), so a chain of 10^4 nodes does not hit recursion limits.

## Steps

1. Keep a map `depth`, with empty children counting 0, and `best = 0`.
2. Post-order over the tree. When a node is finished:
   - `left = depth[node.left]`, `right = depth[node.right]`;
   - `best = max(best, left + right)`;
   - `depth[node] = 1 + max(left, right)`.
3. Return `best`.

## Complexity

- **Time:** O(n), each node is processed twice.
- **Space:** O(n) for the stack and the depth map.
