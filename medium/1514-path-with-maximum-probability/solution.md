# 1514. Path with Maximum Probability

**Difficulty:** Medium · **Tags:** Array, Graph Theory, Heap (Priority Queue), Shortest Path, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/path-with-maximum-probability/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an undirected graph each edge succeeds with some probability, and a path succeeds with the product of its edges' probabilities. Return the highest success probability of any path between two given nodes, or 0 if they are not connected.

## Idea

This is a shortest-path problem in disguise. Multiplying by a probability in `[0, 1]` can never make a path more likely, just as adding a non-negative weight never makes a path shorter. That monotonicity is exactly what Dijkstra's algorithm needs: always expand the node with the best known probability, and once a node is taken out of the priority queue its value is final. We use a max-heap (or a min-heap on the negated probability) instead of a min-heap on distance. (Taking `-log(p)` as edge weights turns it into a textbook shortest path, but multiplying directly avoids logarithms.)

## Steps

1. Build an adjacency list with both directions of every edge.
2. `best[start] = 1`, every other node 0; push `(1, start)` on a max-heap.
3. Pop the most probable entry `(prob, u)`. If `u` is the target, return `prob`. Skip it if `prob < best[u]` (an outdated entry).
4. For each neighbour `v` with edge probability `p`, if `prob * p > best[v]`, update `best[v]` and push it.
5. If the heap empties without reaching the target, return 0.

## Complexity

- **Time:** O((V + E) log E).
- **Space:** O(V + E) for the graph and the heap.
