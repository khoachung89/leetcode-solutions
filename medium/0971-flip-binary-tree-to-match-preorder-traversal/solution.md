# 971. Flip Binary Tree To Match Preorder Traversal

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary tree has `n` nodes with the distinct values `1..n`, and `voyage` is a desired preorder of them. Swapping the two children of a node is a "flip". Return the values of the fewest nodes to flip so that the tree's preorder equals `voyage` (in any order), or `[-1]` if no set of flips achieves it.

## Idea

Do the preorder walk but let `voyage` steer it. The current node must equal the next voyage value, or nothing can fix it: flips below or above do not change which node is visited at this point. After the node, the next voyage value must be the first child visited. If the node has two children and the next value is the right child, flipping is the only way to put it first; otherwise do not flip (flipping a node with fewer than two children never helps, so it is never needed). Since values are distinct, every decision is forced, so the flip set found is the only minimal one and the first mismatch proves impossibility.

An explicit stack replaces recursion: push the child to visit second, then the child to visit first.

## Steps

1. Push the root; `i = 0`.
2. Pop a node. If `node.val != voyage[i]`, return `[-1]`; else `i += 1`.
3. If the node has both children and `node.right.val == voyage[i]`, record a flip and push left, then right; otherwise push right, then left (skipping missing children).
4. When the stack is empty, return the recorded flips.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(n) for the stack and the answer.
