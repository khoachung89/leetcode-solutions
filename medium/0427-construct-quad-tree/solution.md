# 427. Construct Quad Tree

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Tree, Matrix · [Problem on LeetCode](https://leetcode.com/problems/construct-quad-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square 0/1 grid whose side is a power of two must be turned into a quad tree: a square that holds a single value becomes a leaf with that value, and any other square becomes an internal node whose four children describe its top-left, top-right, bottom-left and bottom-right quarters. Return the root.

LeetCode calls the node class `Node`; in this repo it is `QuadNode` (`val`, `isLeaf`, `topLeft`, `topRight`, `bottomLeft`, `bottomRight`), shared from `tools/`.

## Idea

The definition is already recursive, so divide and conquer fits. The naive top-down version asks "is this square uniform?" by scanning it, then recurses into the quarters; every level of recursion scans the whole grid again, so it costs O(n² log n).

Turning the question around removes the rescans: build the four quarters **first** and decide afterwards. A square is uniform exactly when its four quarters came back as leaves holding the same value; in that case the four leaves are merged into one leaf. Otherwise the square becomes an internal node over the four children. Each cell is read once (as a 1 x 1 leaf), and every node does O(1) work on the way back up.

An internal node's `val` is irrelevant (LeetCode accepts either), so we set it to `true`. The tests read the tree back in LeetCode's level-order form of `[isLeaf, val]` pairs, and always show an internal node as `[0, 1]`.

## Steps

1. `build(row, col, size)`: if `size == 1`, return a leaf holding `grid[row][col] == 1`.
2. Otherwise build the four quarters of side `size / 2`.
3. If all four are leaves with the same value, return a single leaf with that value.
4. Else return an internal node with those four children.
5. Answer: `build(0, 0, n)`.

## Complexity

- **Time:** O(n²) for an n x n grid: each cell is visited once and the number of square blocks is about 4/3 of the cells.
- **Space:** O(log n) recursion depth, plus the nodes of the tree (temporary leaves included, O(n²) in the worst case).
