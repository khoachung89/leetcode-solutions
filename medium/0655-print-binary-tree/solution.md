# 655. Print Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/print-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Lay a binary tree out in a grid of strings: one row per level, a fixed number of columns, each node centred above the range of columns that belongs to its subtree, empty cells as `""`.

## Idea

Everything follows from the tree's height `h` (counted in edges). The grid has `h + 1` rows and `2^(h+1) - 1` columns, the size of a perfect tree of that height laid out in order. The root goes to the middle column. A node in row `r` and column `c` owns a block of columns of width `2^(h-r+1) - 1`; its children go to the middles of the left and right halves, i.e. columns `c - 2^(h-r-1)` and `c + 2^(h-r-1)`.

So: one pass to find the height, then one pass that places every node with that offset rule.

## Steps

1. Find the height `h` with a level-by-level walk.
2. Create `h + 1` rows of `2^(h+1) - 1` empty strings.
3. Put the root at `(0, (width - 1) / 2)`.
4. For each placed node at `(r, c)`, place its children at `(r + 1, c ∓ 2^(h-r-1))`.
5. Return the grid.

## Complexity

- **Time:** O(h · 2^h) to build the grid, which dominates the O(n) placement.
- **Space:** O(h · 2^h) for the grid itself.
