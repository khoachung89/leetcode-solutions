# 2603. Collect Coins in a Tree

**Difficulty:** Hard · **Tags:** Array, Tree, Graph Theory, Topological Sort · [Problem on LeetCode](https://leetcode.com/problems/collect-coins-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some vertices of a tree hold a coin. Standing on a vertex collects every coin within distance 2. Starting anywhere, you must collect all coins and come back to the start; return the fewest edges walked.

## Idea

The walk covers a connected set of vertices and crosses each of its edges exactly twice, so we want the smallest subtree that comes within distance 2 of every coin. Build it by peeling:

1. A leaf without a coin is useless; remove it, and repeat (this may expose new coinless leaves). Now every leaf has a coin.
2. A coin leaf is collected from its neighbour's neighbour, so we never need to stand on the leaf or on its parent. Remove all leaves once, then all leaves of the result once more.

What remains is the subtree we must walk. If it has `r` vertices it has `r - 1` edges, and the answer is `2 * (r - 1)`, or 0 when nothing remains.

## Steps

1. Build adjacency lists and degrees.
2. Topological-style queue: remove coinless leaves, decrementing neighbours' degrees and pushing neighbours that become coinless leaves.
3. Twice: collect all current leaves (degree 1), remove them together, decrement their neighbours' degrees.
4. Count remaining vertices `r`; return `max(0, 2 * (r - 1))`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
