# 865. Smallest Subtree with all the Deepest Nodes

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the root of the smallest subtree that contains every node of maximum depth in the tree. (LeetCode 1123 asks the same thing in other words: the lowest common ancestor of the deepest leaves.)

## Idea

The answer is the lowest common ancestor of all deepest nodes. Instead of first finding them and then computing an LCA, one post-order pass can answer both questions, because each node only needs two facts from each child: how tall that child's subtree is, and which node is the answer *inside* that subtree.

At a node with left height `lh` and right height `rh`:

- `lh > rh`: every deepest node of this subtree lies on the left, so the answer is the left child's answer.
- `rh > lh`: symmetric, take the right child's answer.
- `lh == rh`: deepest nodes exist on both sides (or the node is a leaf), so the node itself is the smallest subtree holding them all.

The height returned upwards is `max(lh, rh) + 1`.

## Steps

1. Define `dfs(node)` returning `(height, subtree)`; `dfs(null) = (0, null)`.
2. Recurse into both children.
3. Return the taller side's subtree with height + 1, or the node itself when the heights are equal.
4. The answer is the subtree returned for the root.

## Complexity

- **Time:** O(n): every node is visited once.
- **Space:** O(h) for the recursion, `h` being the tree height (at most 500 nodes here).
