# 803. Bricks Falling When Hit

**Difficulty:** Hard · **Tags:** Array, Union-Find, Matrix · [Problem on LeetCode](https://leetcode.com/problems/bricks-falling-when-hit/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid holds bricks that stay up only if they connect (through side neighbours) to the top row. A sequence of hits removes one cell at a time; after each hit, every brick that lost its connection drops and disappears. Report how many bricks drop after each hit.

## Idea

Removing edges is hard for union-find, but adding them is easy. So play the hits **backwards**: remove every hit brick first, build the components of what is left, and then restore the hit bricks one by one in reverse order. A virtual `roof` node joins every top-row brick. When a brick is restored, the roof component grows; the bricks that join it at that moment (minus the restored brick itself) are exactly the ones that fell when that brick was hit in forward time.

## Steps

1. Copy the grid and clear every hit cell.
2. Build a union-find over all cells plus `roof`; union each remaining brick with `roof` (if in row 0) and with brick neighbours.
3. Walk the hits from last to first. Skip a hit on a cell that was empty in the original grid (answer 0).
4. Otherwise note `before = size(roof)`, put the brick back, union it with `roof` and its neighbours, note `after`.
5. The answer for that hit is `max(0, after - before - 1)`.

## Complexity

- **Time:** O((R·C + H) · α(R·C)), almost linear.
- **Space:** O(R·C) for the union-find and grid copy.
