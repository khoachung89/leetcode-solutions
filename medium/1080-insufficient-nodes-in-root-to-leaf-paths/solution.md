# 1080. Insufficient Nodes in Root to Leaf Paths

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove from a binary tree every node through which no root-to-leaf path has a sum of at least `limit`, all removals at once, and return the remaining tree (possibly empty).

## Idea

A node survives exactly when **one of its subtrees** still contains a good path. So decide bottom-up: carry the sum from the root down to each node, decide leaves directly (`sum >= limit`), and let an inner node survive if at least one child survived. A child that did not survive is detached on the way back up. A missing child is not a path at all, so it never rescues a node; this is what makes a node with one child that gets cut also disappear.

## Steps

1. `keep(node, above)`: `total = above + node.val`.
2. For a leaf return `total >= limit`.
3. Otherwise recurse into each existing child with `total`; set a child pointer to null when its call returns false.
4. Return true if either child was kept.
5. The answer is `root` if `keep(root, 0)` is true, else null.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) recursion depth, where h is the tree height.
