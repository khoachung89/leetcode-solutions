# 590. N-ary Tree Postorder Traversal

**Difficulty:** Easy · **Tags:** Stack, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/n-ary-tree-postorder-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

LeetCode calls the node class `Node`; here it is `NaryNode` (`val`, `children`).

## What is asked

List the values of a tree whose nodes may have any number of children in postorder: the subtrees of a node's children from left to right first, then the node itself.

## Idea

Postorder read backwards is "node, then children from right to left", which is a preorder of the mirrored tree and is easy to produce with a stack. So we generate that sequence iteratively and reverse it at the end.

## Steps

1. Start with a stack holding the root (empty for an empty tree).
2. Pop a node and append its value.
3. Push its children from left to right, so the rightmost is popped next.
4. When the stack is empty, reverse the collected values.

## Complexity

- **Time:** O(n), each node is pushed and popped once, plus one reversal.
- **Space:** O(n) for the stack and the result.
