# 100. Same Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/same-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the roots of two binary trees, decide whether they are identical: the same shape, with equal values in every matching position.

## Idea

Two trees are the same when their roots are both empty, or both present with equal values and the same left subtrees and the same right subtrees. Walk both trees together, always looking at a pair of nodes in the same position. The first pair where one node is missing or the values differ proves they are different. Using a stack of pairs instead of recursion keeps deep (chain-shaped) trees safe; a queue would give the same result in breadth-first order.

## Steps

1. Push the pair `(p, q)`.
2. Pop a pair `(a, b)`:
   - Both empty: nothing to compare, continue.
   - Exactly one empty, or `a.val != b.val`: return false.
   - Otherwise push `(a.left, b.left)` and `(a.right, b.right)`.
3. If the stack empties, return true.

## Complexity

- **Time:** O(min(n, m)), we stop at the first difference.
- **Space:** O(min(n, m)) in the worst case for the stack.
