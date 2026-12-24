# 1036. Escape a Large Maze

**Difficulty:** Hard · **Tags:** Array, Hash Table, Depth-First Search, Breadth-First Search, Bidirectional Search · [Problem on LeetCode](https://leetcode.com/problems/escape-a-large-maze/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a one-million by one-million grid, a few hundred cells at most are blocked. Decide whether you can walk (up, down, left, right) from a source cell to a target cell without stepping on a blocked cell or leaving the grid.

## Idea

The grid has 10^12 cells, so a full BFS is out of the question. But a few blocked cells can only fence in a small area. With `b` blocks, the largest region they can cut off is a triangle in a corner of the grid, closed by a diagonal of `b` cells, holding about `b * (b - 1) / 2` cells. So run a BFS from the source and stop early:

- if it reaches the target, the answer is yes;
- if it has visited more than `b * (b - 1) / 2` cells, the source is not trapped;
- if the queue empties first, the source is trapped and the target was not reachable.

Being "not trapped" at the source is not enough: the target may be the one fenced in. Run the same capped BFS from the target too, and answer yes only if both ends are free (or one search finds the other end).

## Steps

1. Put the blocked cells in a hash set, encoding `(r, c)` as `r * 10^6 + c`.
2. `limit = b * (b - 1) / 2`.
3. `escapes(start, goal)`: BFS from `start`, skipping blocked, seen or out-of-grid cells.
   - Return `true` on reaching `goal` or when the seen set grows past `limit`.
   - Return `false` if the queue empties.
4. Return `escapes(source, target) and escapes(target, source)`.

## Complexity

- **Time:** O(b^2) per search, since each BFS stops after about `b^2 / 2` cells.
- **Space:** O(b^2) for the seen set and queue.
