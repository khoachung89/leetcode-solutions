# 1210. Minimum Moves to Reach Target with Rotations

**Difficulty:** Hard · **Tags:** Array, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A two-cell snake starts horizontally in the top-left corner of an `n x n` grid with blocked cells. It can slide right, slide down, or rotate (clockwise from horizontal, counterclockwise from vertical) when the needed cells are free. Find the fewest moves to lie horizontally in the bottom-right corner, or `-1`.

## Idea

The snake's whole situation is captured by its tail cell plus its orientation: `(r, c, o)`, with the head at `(r, c+1)` if horizontal and `(r+1, c)` if vertical. That is at most `2n²` states, and every move costs 1, so plain BFS over states gives the minimum. The only work is listing each move's conditions:

- Horizontal: slide right needs `(r, c+2)` free; slide down and clockwise rotation both need `(r+1, c)` and `(r+1, c+1)` free.
- Vertical: slide down needs `(r+2, c)` free; slide right and counterclockwise rotation both need `(r, c+1)` and `(r+1, c+1)` free.

## Steps

1. BFS from `(0, 0, horizontal)` with a visited set over `(r, c, o)`, level by level.
2. If a dequeued state is `(n-1, n-2, horizontal)`, return the current level.
3. Otherwise push every legal, unvisited neighbour state.
4. If the queue empties, return `-1`.

## Complexity

- **Time:** O(n²): each of the `2n²` states is processed once with O(1) work.
- **Space:** O(n²) for the visited set and queue.
