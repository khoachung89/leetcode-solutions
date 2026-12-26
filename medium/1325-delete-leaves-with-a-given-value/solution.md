# 1325. Delete Leaves With a Given Value

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/delete-leaves-with-a-given-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove every leaf whose value equals a target. Removing leaves can turn their parents into leaves with the target value, and those must go too, repeatedly, until no such leaf is left. Return the remaining tree (possibly empty).

## Idea

Whether a node disappears depends on what is left below it, so decide bottom-up: in **post-order**, a node is handled only after both subtrees are already pruned. At that moment, a child that has become a leaf holding the target is exactly a child that must be cut. One pass is enough; no repeated sweeps are needed.

To avoid deep recursion on a skewed tree (up to 3000 nodes), the post-order is produced iteratively: a preorder that visits root, then right, then left, read backwards, lists every child before its parent.

## Steps

1. Collect the nodes with a stack in root-right-left order.
2. Go through that list backwards. For each node, if its left child is now a leaf with value `target`, set `left` to null; same for the right child.
3. Finally, if the root itself is a leaf with value `target`, return null; otherwise return the root.

## Complexity

- **Time:** O(n), each node is pushed, listed and checked once.
- **Space:** O(n) for the order list and the stack.
