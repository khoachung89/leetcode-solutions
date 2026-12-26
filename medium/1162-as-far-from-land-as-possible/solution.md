# 1162. As Far from Land as Possible

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/as-far-from-land-as-possible/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a square grid of land (1) and water (0) cells, find the water cell whose Manhattan distance to the nearest land cell is as large as possible and return that distance, or `-1` if the grid has no land or no water.

## Idea

Running a BFS from each water cell would cost O(n^4). Reverse the view: start one BFS from **all land cells at once**. The wave reaches every water cell at exactly its distance to the nearest land, and on an open grid the BFS step distance equals the Manhattan distance. The last water cell reached is the farthest one.

## Steps

1. Put every land cell in the queue with distance 0; mark water as unvisited.
2. If there is no land or no water, return `-1`.
3. Pop cells in BFS order; give each unvisited neighbour the distance of the current cell plus one and push it.
4. The distance of the last newly reached cell is the answer.

## Complexity

- **Time:** O(n^2), every cell enters the queue once.
- **Space:** O(n^2) for the distances and the queue.
