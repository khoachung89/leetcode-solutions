# 200. Number of Islands

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-islands/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds `'1'` for land and `'0'` for water. Land cells that touch horizontally or vertically belong to the same island. Count the islands.

## Idea

The grid is a graph: each land cell is a node, linked to its land neighbours in four directions. An island is a connected component, so we count components. Scan the cells; the first time we meet a land cell that has not been visited, it starts a new island, and a flood fill from it marks the whole component. Marking can be done in place by turning visited land into water ("sinking" it), which avoids a separate visited array.

## Steps

1. `islands = 0`.
2. For every cell `(r, c)` holding `'1'`:
   - add 1 to `islands`;
   - set it to `'0'`, push it on a stack, and while the stack is not empty pop a cell and sink and push each neighbour that is still `'1'`.
3. Return `islands`.

An explicit stack is used instead of recursion so that a large all-land grid cannot overflow the call stack. BFS or union-find give the same count.

## Complexity

- **Time:** O(m·n), every cell is sunk at most once and looked at a constant number of times.
- **Space:** O(m·n) in the worst case for the stack.
