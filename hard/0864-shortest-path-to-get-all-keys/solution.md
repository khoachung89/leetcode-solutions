# 864. Shortest Path to Get All Keys

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-to-get-all-keys/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid with walls, a start cell, up to six lowercase keys and their matching uppercase locks, find the fewest single moves needed to pick up every key. A lock can only be entered once its key is held. Return `-1` if it is impossible.

## Idea

Plain BFS over cells fails because coming back to the same cell can be useful: after picking up a key, a previously blocked lock opens, and the route that looked like a detour is now required. What matters is not just *where* we are but *which keys we hold*.

So the BFS state is `(row, col, keys)`, where `keys` is a bitmask of at most 6 bits. Two visits to the same cell with different key sets are different states; the same cell with the same keys is pointless to revisit. Every move costs 1, so BFS by levels finds the minimum number of moves, and the first state whose mask has every key is the answer.

The state space is `m * n * 2^K` with `K <= 6`, at most `30 * 30 * 64 = 57600` states.

## Steps

1. Scan the grid: find `@` and build `allKeys`, the mask of keys present.
2. BFS from `(start, 0)` with a `seen[row][col][mask]` table.
3. For each state popped at distance `steps`: if `mask == allKeys`, return `steps`.
4. Try the four neighbours: skip walls, outside cells and locks whose bit is not in the mask; picking up a key ORs its bit in. Enqueue unseen states.
5. If the queue empties, return `-1`.

## Complexity

- **Time:** O(m * n * 2^K) states, each with 4 moves.
- **Space:** O(m * n * 2^K) for the visited table.
