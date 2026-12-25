# 107. Binary Tree Level Order Traversal II

**Difficulty:** Medium · **Tags:** Tree, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Group the values of a binary tree by depth, each group read left to right, but list the groups from the deepest level up to the root.

## Idea

Only the order of the groups changes compared with problem 102; the contents of each group stay the same. BFS naturally discovers levels from the top, and we cannot know the deepest level before reaching it. So collect the levels top-down exactly as in problem 102, then reverse the outer list once at the end.

Inserting each new level at the front of the result would also work, but on an array that costs O(levels) per insertion; a single reversal at the end is linear.

## Steps

1. Run level-by-level BFS: start with `level = [root]` (nothing for an empty tree).
2. For each level, append its values (left to right) to `result` and build the next level from the children.
3. Reverse `result` and return it.

## Complexity

- **Time:** O(n) for the BFS plus O(h) for the final reversal of `h` levels.
- **Space:** O(w) for the level lists, where `w` is the widest level, plus the output.
