# 778. Swim in Rising Water

**Difficulty:** Hard · **Tags:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Minimax, Heap (Priority Queue), Matrix, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/swim-in-rising-water/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` grid holds the distinct elevations `0..n*n-1`. At time `t` you may move between adjacent cells whose elevations are both at most `t`, instantly. Find the earliest time at which you can get from the top-left to the bottom-right cell.

## Idea

The answer is the smallest `t` such that the cells with elevation `<= t` connect the two corners; equivalently, the path whose highest cell is lowest (a minimax path). Because the elevations are exactly `0..n*n-1`, we can raise the water one level at a time: at time `t` exactly one new cell, the one with elevation `t`, becomes usable. Join it with its already-usable neighbours in a union-find structure. The first `t` at which both corners are in the same component is the answer. (A Dijkstra variant with a min-heap keyed on the path maximum, or a binary search on `t` with BFS, also work.)

## Steps

1. Record, for every elevation, which cell has it.
2. For `t = 0, 1, ...`: take the cell with elevation `t`, and union it with every neighbour whose elevation is `<= t`.
3. After each step, if the two corners share a root, return `t`.

## Complexity

- **Time:** O(n² · α(n²)), nearly linear in the number of cells.
- **Space:** O(n²) for the position table and the union-find parents.
