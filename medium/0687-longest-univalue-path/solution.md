# 687. Longest Univalue Path

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/longest-univalue-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary tree, find the longest path (counted in edges) whose nodes all hold the same value. The path does not have to pass through the root.

## Idea

Every path has one highest node where it bends. At that node the path is a left "arm" plus a right "arm" going down through same-valued nodes. So a post-order DFS returns, for each node, the length of its longest downward same-value arm; the parent uses a child's arm only if the child's value matches. At each node we also update the answer with `left + right`, the path that bends there. The parent may extend only one side, so the function returns `max(left, right)`.

## Steps

1. `arm(node)`: return 0 for an empty node.
2. Compute the arms of both children.
3. A child's arm counts as `arm + 1` if the child exists and has the same value, else 0.
4. Update `best` with `left + right`; return `max(left, right)`.
5. Call `arm(root)` and return `best`.

## Complexity

- **Time:** O(n), each node is visited once.
- **Space:** O(h) for the recursion, h = tree height (O(n) for a chain).
