# 1377. Frog Position After T Seconds

**Difficulty:** Hard · **Tags:** Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/frog-position-after-t-seconds/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A frog starts at vertex 1 of an undirected tree. Every second it jumps to a uniformly random unvisited neighbour; when there is none it stays put forever. Return the probability that it sits on `target` after exactly `t` seconds.

## Idea

Rooting the tree at vertex 1, "unvisited neighbours" are exactly the children of the current vertex, because the frog only ever walks downwards. So the frog follows one root-to-node path, and the probability of reaching a vertex is the product of `1 / (number of children)` along that path. A BFS computes every vertex's depth and arrival probability in one pass.

Then three cases decide the answer for `target` at depth `d`:

- `d > t`: the frog cannot get there in time, answer 0.
- `d == t`: it arrives exactly at the end, answer is the path probability.
- `d < t`: it arrives early; it stays only if `target` has no children (a leaf). Otherwise it must jump away, answer 0.

Vertex 1 is the root even if it is a leaf of the tree in the usual sense; with `n = 1` the frog simply stays there.

## Steps

1. Build an adjacency list.
2. BFS from 1. For a vertex `u` with `c` unvisited neighbours, each of them gets depth `depth[u] + 1` and probability `prob[u] / c`.
3. Apply the three cases above to `target`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
