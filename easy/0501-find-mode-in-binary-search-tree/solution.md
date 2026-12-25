# 501. Find Mode in Binary Search Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/find-mode-in-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The tree is a BST where duplicates are allowed (left subtree values are less than or equal, right subtree values greater than or equal). Return every value that occurs most often, in any order.

## Idea

A hash map of counts works for any tree but costs O(n) extra space. In a BST the in-order traversal produces the values in sorted order, so all copies of a value are visited back to back. That turns the problem into "longest runs in a sorted list": keep the previous value, the length of the current run and the best length so far.

- If the current run beats the best, the mode list restarts with this value.
- If it ties the best, the value joins the list.

Because the list is updated as the run grows, a value may be added when its run first reaches the best length and later the list is reset if the run keeps growing, which is exactly right. An iterative in-order traversal keeps deep (chain-shaped) trees safe.

## Steps

1. Walk the tree in order with an explicit stack.
2. For each node, extend the run if its value equals the previous one, otherwise start a new run of 1.
3. If `run > best`, set `best = run` and `modes = [val]`; if `run == best`, append `val`.
4. Return `modes`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the stack (h = tree height), besides the output.
