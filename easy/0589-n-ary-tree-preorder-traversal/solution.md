# 589. N-ary Tree Preorder Traversal

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/n-ary-tree-preorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

LeetCode calls the node class `Node`; here it is `NaryNode` (`val`, `children`).

## What is asked

List the values of a tree whose nodes may have any number of children in preorder: a node first, then each child's subtree from left to right.

## Idea

The recursive version is three lines. The iterative one (the follow-up) uses a stack: pop a node, record it, and push its children so that the leftmost comes off next. A stack is last-in first-out, so the children go in from right to left.

## Steps

1. Start with a stack holding the root (empty for an empty tree).
2. Pop a node and append its value to the result.
3. Push its children in reverse order.
4. Repeat until the stack is empty.

## Complexity

- **Time:** O(n), each node is pushed and popped once.
- **Space:** O(n) in the worst case for the stack (a root with many children).
