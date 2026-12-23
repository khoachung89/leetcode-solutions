# 407. Trapping Rain Water II

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/trapping-rain-water-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid gives the height of each unit cell of a terrain. After rain, how many units of water stay trapped on it?

## Idea

The water level above a cell is limited by the lowest point of the "wall" that separates it from the outside. Start with the border cells as the wall and keep them in a min-heap. Always take the lowest wall cell: its height is the level water can reach for any unvisited neighbour, because every other route to the outside passes a wall cell at least as high. A neighbour below that level holds `level - height` units; the neighbour then joins the wall at height `max(level, height)` (filled water raises it). This is Dijkstra-like: each cell is settled with the smallest possible "escape height".

## Steps

1. Push every border cell with its height into a min-heap and mark it visited. Grids with fewer than 3 rows or columns trap nothing.
2. Pop the lowest cell `(level, r, c)`.
3. For each unvisited neighbour with height `h`: mark it, add `max(0, level - h)` to the answer, and push it with height `max(level, h)`.
4. Repeat until the heap is empty.

## Complexity

- **Time:** O(mn log(mn)), each cell is pushed and popped once.
- **Space:** O(mn) for the heap and the visited marks.
