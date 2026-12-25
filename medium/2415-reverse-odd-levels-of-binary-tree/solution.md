# 2415. Reverse Odd Levels of Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a perfect binary tree (every level full), reverse the order of the values on every odd-numbered level (the root is level 0) and return the root. Only values move; the shape stays.

## Idea

Reversing a full level means the k-th node from the left trades values with the k-th node from the right. Those two nodes are mirror images of each other. Mirror pairs are easy to walk together, exactly as in the symmetric-tree check (problem 101): the mirror partners of `(a, b)`'s children are `(a.left, b.right)` and `(a.right, b.left)`. Start with `(root.left, root.right)` on level 1 and swap the pair's values whenever the level is odd.

A BFS that collects each odd level into a list and reverses the values works too; the pair walk just needs no per-level list.

## Steps

1. Push `(root.left, root.right, 1)` on a stack.
2. Pop `(a, b, level)`. If `a` is empty, skip (in a perfect tree `b` is empty too).
3. If `level` is odd, swap `a.val` and `b.val`.
4. Push `(a.left, b.right, level + 1)` and `(a.right, b.left, level + 1)`.
5. When the stack is empty, return `root`.

## Complexity

- **Time:** O(n), every non-root node is in exactly one pair.
- **Space:** O(n) for the stack in the worst case (O(log n) with recursion, since the tree is perfect).
