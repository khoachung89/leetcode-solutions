# 2699. Modify Graph Edge Weights

**Difficulty:** Hard · **Tags:** Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/modify-graph-edge-weights/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected connected graph has some edges with known positive weights and some marked `-1`, whose weight we may choose (a positive integer up to `2 * 10^9`). Choose those weights so that the shortest distance from `source` to `destination` becomes exactly `target`, and return all edges with their final weights; return an empty list if no choice works.

## Idea

Two extreme settings bound what is reachable:

- Every free edge at weight 1 gives the **smallest** possible distance. If even that exceeds `target`, no answer exists.
- Every free edge made huge is as if they were removed. If the fixed edges alone already give a distance below `target`, no answer exists either.

Between those extremes a solution always exists; the question is how to find it without trying edges one by one.

**Pass 1.** Run Dijkstra from `source` with every free edge at weight 1. Call the result `first[v]` and let `diff = target - first[destination]`. If `diff < 0`, return `[]`.

**Pass 2.** Run Dijkstra again, and this time decide each free edge's weight the moment it is first used. When we pop node `u` with final distance `d` and look at a free edge `u - v`, we would like `v` to end up at distance `first[v] + diff`, i.e. "the old distance, stretched by the slack". So set the edge to `max(1, first[v] + diff - d)`. Along the old shortest path this stretches the whole route to exactly `target`; elsewhere it keeps detours from becoming shortcuts. Because a weight is fixed before the edge is used, pass 2 is an ordinary Dijkstra on the final graph, so `second[destination]` is the true final distance.

If `second[destination] != target`, the fixed edges already form a shorter path, so return `[]`. Otherwise give every free edge that was never raised weight 1 (that is how pass 2 used it) and return the edges.

## Steps

1. Build an adjacency list that stores the edge index with each neighbour.
2. Dijkstra with free edges at 1 gives `first`; if `first[destination] > target`, return `[]`.
3. `diff = target - first[destination]`.
4. Dijkstra again; when relaxing a free edge from `u` (distance `d`) to `v`, raise it to `first[v] + diff - d` if that is more than 1 and store the new weight.
5. If the new distance to `destination` is not `target`, return `[]`.
6. Set the remaining `-1` edges to 1 and return all edges.

## Complexity

- **Time:** O((n + m) log n) for two runs of Dijkstra with a binary heap.
- **Space:** O(n + m) for the graph, the distances and the heap.
