# 994. Rotting Oranges

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/rotting-oranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds empty cells, fresh oranges and rotten oranges. Each minute, every fresh orange next to a rotten one (up, down, left, right) turns rotten. Return how many minutes pass until no fresh orange remains, or -1 if some never rot.

## Idea

Rot spreads from all rotten oranges at once, at one cell per minute, so the minute an orange rots is its shortest grid distance to any initially rotten orange. That is a BFS that starts with every rotten cell in the queue at distance 0 (multi-source BFS). Processing the queue one level at a time turns each level into one minute.

Count the fresh oranges up front; if the BFS ends with some still fresh, they were unreachable.

## Steps

1. Scan the grid: collect rotten cells as the first frontier and count fresh ones.
2. While the frontier is non-empty and fresh oranges remain: rot every fresh neighbour of the frontier, collect them as the next frontier, and add one minute.
3. Return the minutes if nothing fresh is left, otherwise -1.

## Complexity

- **Time:** O(rows · cols): each cell enters the frontier at most once.
- **Space:** O(rows · cols) for the grid copy and the frontier.
