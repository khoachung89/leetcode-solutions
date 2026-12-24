# 1368. Minimum Cost to Make at Least One Valid Path in a Grid

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Graph Theory, Heap (Priority Queue), Matrix, Shortest Path, 0-1 BFS, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each cell of a grid holds an arrow (1 right, 2 left, 3 down, 4 up). Starting at the top-left cell and following arrows, we want to reach the bottom-right cell. Changing the arrow of a cell costs 1 (once per cell). Find the minimum total cost.

## Idea

Model the grid as a graph: from every cell there is an edge to each of its up to four neighbours. Moving the way the arrow already points is free (weight 0); moving any other way means changing that arrow (weight 1). The answer is the shortest path from the top-left to the bottom-right cell.

An optimal path never visits a cell twice, so each cell's arrow is changed at most once and the edge weights are exact. With weights only 0 and 1, Dijkstra can be replaced by **0-1 BFS**: a deque where a node reached through a 0-edge goes to the front and one reached through a 1-edge goes to the back. The deque then always holds distances `d` and `d + 1` in sorted order, just like Dijkstra's heap, but each operation is O(1).

## Steps

1. `dist` = infinity everywhere except `dist[0][0] = 0`; deque = `[(0, 0)]`.
2. Pop from the front. If it is the target, return its distance.
3. For each direction `k`, compute the neighbour; the weight is 0 if the cell's arrow equals `k + 1`, else 1.
4. If `dist + weight` improves the neighbour, update it and push it to the front (weight 0) or the back (weight 1).

## Complexity

- **Time:** O(m * n): each cell is relaxed a constant number of times and has 4 edges.
- **Space:** O(m * n) for distances and the deque.
