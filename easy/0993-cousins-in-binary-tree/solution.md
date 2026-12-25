# 993. Cousins in Binary Tree

**Difficulty:** Easy · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/cousins-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a tree with distinct values and two values `x` and `y` that are in it, decide whether their nodes are cousins: at the same depth but with different parents.

## Idea

Two facts are needed for each value: its depth and its parent. A level-by-level BFS gives the depth for free, so while scanning a level, record the parent of `x` or `y` if either appears. After the level:

- both found: same depth, so they are cousins exactly when the parents differ (siblings share a parent);
- only one found: the other is deeper or shallower, so they cannot be cousins.

## Steps

1. Put the root (with no parent) in the current level.
2. For each level, look at every node; if its value is `x` or `y`, store its parent. Queue the children together with this node as their parent.
3. If both values were seen on this level, return whether their parents differ; if only one was, return false.
4. Move to the next level.

## Complexity

- **Time:** O(n) in the worst case.
- **Space:** O(w), the widest level.
