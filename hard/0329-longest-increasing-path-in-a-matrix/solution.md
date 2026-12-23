# 329. Longest Increasing Path in a Matrix

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/longest-increasing-path-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a grid of integers, find the length of the longest path that moves up, down, left or right and whose values strictly increase at every step.

## Idea

Draw an edge from each cell to every neighbour with a strictly larger value. Values strictly increase along an edge, so this graph has **no cycles**: it is a DAG, and the task is its longest path.

Two standard ways:

- **DFS with memoization:** `best(cell) = 1 + max(best(larger neighbour))`. Simple, but the recursion can go as deep as the number of cells (40,000), which overflows default stacks in some languages.
- **Topological sort by layers (used here):** count for each cell how many smaller neighbours it has (its in-degree). Cells with in-degree 0 are local minima, the first layer. Remove a layer, lower the in-degree of each larger neighbour, and the cells that reach 0 form the next layer. Each layer extends the longest path by one, so the number of layers is the answer. It is iterative, so there is no recursion depth to worry about.

## Steps

1. For each cell, `indeg` = number of neighbours with a smaller value.
2. Start `layer` with every cell of in-degree 0; `length = 0`.
3. While `layer` is not empty: `length += 1`; for each cell in it and each larger neighbour, decrement that neighbour's in-degree and add it to the next layer when it hits 0.
4. Return `length`.

## Complexity

- **Time:** O(m · n), each cell and each of its up to 4 edges is handled a constant number of times.
- **Space:** O(m · n) for the in-degrees and the layers.
