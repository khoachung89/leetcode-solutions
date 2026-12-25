# 103. Binary Tree Zigzag Level Order Traversal

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Group the values of a binary tree by depth, like a level order traversal, but alternate the reading direction: the first level left to right, the next right to left, and so on.

## Idea

The set of values on each level does not depend on the direction; only the order inside each level's list does. So run the ordinary level-by-level BFS of problem 102 and keep a flag that flips after every level. When the flag says "right to left", reverse that level's list before storing it.

It is tempting to change the order in which children are pushed instead, but that easily scrambles the next level. Reversing only the output list keeps the traversal itself simple and correct.

## Steps

1. Start with `level = [root]` (or return `[]` for an empty tree) and `leftToRight = true`.
2. Collect the values of the current level from left to right; reverse them if `leftToRight` is false; append to the result.
3. Flip `leftToRight`.
4. Build the next level from the children of the current level, left child before right child.
5. Repeat until a level is empty.

## Complexity

- **Time:** O(n), each node is visited once and each value is reversed at most once.
- **Space:** O(w) for the level lists, where `w` is the widest level, plus the output.
