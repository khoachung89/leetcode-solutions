# 404. Sum of Left Leaves

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/sum-of-left-leaves/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the values of all leaves that are the left child of their parent in a binary tree.

## Idea

Whether a leaf counts depends on how we reached it, not on the leaf itself. So during the traversal we carry one extra bit with each node: "am I a left child?". A node that has no children and carries the flag contributes its value. The root is nobody's child, so a single-node tree sums to 0.

## Steps

1. Push `(root, false)` on a stack (skip if the tree is empty).
2. Pop `(node, isLeft)`. If `node` is a leaf, add its value when `isLeft` is true.
3. Otherwise push `(left, true)` and `(right, false)` for the children that exist.
4. Return the total when the stack is empty.

## Complexity

- **Time:** O(n), every node is visited once.
- **Space:** O(h) for the stack, where `h` is the tree height (O(n) in the worst case).
