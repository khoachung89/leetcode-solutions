# 1026. Maximum Difference Between Node and Ancestor

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over all pairs where one node is an ancestor of the other, find the largest absolute difference of their values.

## Idea

For a fixed node, the best ancestor to pair it with is either the smallest or the largest value above it. So instead of comparing pairs, carry the minimum and maximum of the root-to-node path down the tree. At every node, `max - min` over the path (including the node) is the best difference that ends at that node, and the answer is the largest of these.

## Steps

1. Push `(root, root.val, root.val)` on a stack.
2. Pop `(node, lo, hi)`; update `lo = min(lo, node.val)` and `hi = max(hi, node.val)`.
3. Update the answer with `hi - lo`.
4. Push each child with the updated `lo` and `hi`.
5. Return the answer.

## Complexity

- **Time:** O(n), each node is handled once.
- **Space:** O(h) for the stack, O(n) in the worst case.
