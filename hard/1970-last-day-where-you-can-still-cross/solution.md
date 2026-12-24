# 1970. Last Day Where You Can Still Cross

**Difficulty:** Hard · **Tags:** Array, Binary Search, Depth-First Search, Breadth-First Search, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/last-day-where-you-can-still-cross/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid starts as all land, and each day one more cell (given in order, 1-based) turns into water. Find the last day on which one can still walk on land, moving in four directions, from some cell of the top row to some cell of the bottom row.

## Idea

Flooding only removes land, so "can cross" is monotone: true up to some day, false afterwards. Binary search on the day with a BFS per check works in O(rc log rc). A neater way is to run time backwards: start from the fully flooded grid and turn the cells back into land in reverse order. Adding land only merges regions, which is exactly what Union-Find handles well. Add two virtual nodes, one joined to every land cell in the top row and one to every land cell in the bottom row. Restoring `cells[d]` (0-based) gives the grid as it was on day `d`, when only the first `d` cells were flooded; the first time the two virtual nodes become connected during the backward sweep, `d` is the answer.

## Steps

1. Create a Union-Find over the `row * col` cells plus `top` and `bottom`.
2. For `d` from the last index down to 0: mark `cells[d]` as land; union it with `top` if it is in row 1, with `bottom` if it is in the last row, and with every land neighbour.
3. If `top` and `bottom` share a root, return `d`.
4. Return 0 if they never connect (cannot happen within LeetCode's limits, but keeps the function total).

## Complexity

- **Time:** O(rc · α(rc)), each cell is added once with four unions.
- **Space:** O(rc) for the parent array and the land flags.
