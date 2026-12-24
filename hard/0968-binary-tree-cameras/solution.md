# 968. Binary Tree Cameras

**Difficulty:** Hard · **Tags:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-cameras/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A camera placed on a node watches that node, its parent and its children. Find the fewest cameras that together watch every node of the tree.

## Idea

Look at a leaf. A camera on the leaf watches only the leaf and its parent; a camera on the parent watches the leaf, the parent, the sibling and the grandparent. So the parent is never a worse choice: **never put a camera on a leaf, put it on the leaf's parent**. Applying this rule from the bottom up gives an optimal greedy, processed in post-order (children before parents). Each node reports one of three states to its parent:

- `UNCOVERED`: not watched yet, the parent must take a camera;
- `CAMERA`: has a camera, so the parent is watched;
- `COVERED`: watched by a child, has no camera.

A missing child counts as `COVERED`, so it neither demands a camera nor watches anything. For a node:

1. if any child is `UNCOVERED`, place a camera here (`CAMERA`);
2. else if any child has a camera, this node is `COVERED`;
3. else this node is `UNCOVERED` and leaves the job to its parent.

The root has no parent, so if it ends `UNCOVERED` it needs one more camera.

## Steps

1. Produce a post-order of the nodes (iteratively, to survive a 1000-node chain).
2. For each node in that order, compute its state from its children's states as above, counting cameras.
3. Add one camera if the root is `UNCOVERED`; return the count.

## Complexity

- **Time:** O(n), each node is processed once.
- **Space:** O(n) for the order and the state table.
