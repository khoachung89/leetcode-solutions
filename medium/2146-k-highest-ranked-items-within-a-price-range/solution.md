# 2146. K Highest Ranked Items Within a Price Range

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Sorting, Heap (Priority Queue), Matrix · [Problem on LeetCode](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid of walls (0), empty floor (1) and item cells (any value above 1, the item's price), you start at a given cell and walk in four directions. Among items reachable and priced within a range, return the positions of the `k` best, ranked by shortest walking distance, then lower price, then smaller row, then smaller column.

## Idea

The first ranking key is the shortest path length in an unweighted grid, which is exactly what BFS computes. If we process BFS one level (one distance) at a time, every cell in a level ties on distance, so within a level we only need to sort by `(price, row, column)`. Levels come out in increasing distance, so we can append each sorted level to the answer and stop as soon as we have `k` positions, without exploring the rest of the grid.

## Steps

1. Mark the start as seen; the current level is just the start cell.
2. While the level is not empty and fewer than `k` answers are collected:
   - Keep the cells whose value is not 1 and lies in `[low, high]`, sort them by `(price, row, column)` and append until `k` is reached.
   - Build the next level from unseen, non-wall neighbours of the current level.
3. Return the collected positions.

Note that a value of 1 means empty floor, not an item, even when the price range starts at 1.

## Complexity

- **Time:** O(R·C·log(R·C)) in the worst case for the sorts; BFS itself is O(R·C).
- **Space:** O(R·C) for the seen grid and the levels.
