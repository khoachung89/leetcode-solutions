# 1765. Map of Highest Peak

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/map-of-highest-peak/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Assign a non-negative height to every cell of a grid so that water cells are 0 and neighbouring cells differ by at most 1, making the tallest cell as tall as possible. Return the heights.

## Idea

A land cell can never be higher than its distance to the nearest water cell (each step away from water adds at most 1). Setting every cell exactly to that distance satisfies all the rules, so it is optimal. The distance to the nearest of many sources is a **multi-source BFS**: start the queue with all water cells at height 0.

## Steps

1. Fill `height` with -1 (unvisited); put every water cell in the queue with height 0.
2. Pop cells in BFS order; give each unvisited neighbour `height + 1` and push it.
3. When the queue empties, every cell holds its distance to the closest water; return the grid.

## Complexity

- **Time:** O(m · n), every cell enters the queue once.
- **Space:** O(m · n) for the output and the queue.
