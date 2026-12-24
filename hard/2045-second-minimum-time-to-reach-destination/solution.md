# 2045. Second Minimum Time to Reach Destination

**Difficulty:** Hard · **Tags:** Breadth-First Search, Graph Theory, Shortest Path, Dijkstra's Algorithm, K Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/second-minimum-time-to-reach-destination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a connected undirected graph every edge takes the same travel time, and every vertex has a traffic light that all switch together between green and red every `change` minutes (green first). You may only leave a vertex on green and must wait otherwise; revisiting vertices and edges is allowed. Return the smallest arrival time at vertex `n`, starting from vertex 1 at time 0, that is strictly larger than the fastest arrival time.

## Idea

The lights are the same everywhere and depend only on the clock, and every edge costs the same. So the arrival time depends only on how many edges the walk uses, and it grows strictly with that number. The question becomes: what is the second smallest **distinct** number of edges of a walk from 1 to `n`? A BFS that records, for every vertex, the smallest and the second smallest distinct distance answers it: a vertex is enqueued at most twice. The answer always exists (walk one edge back and forth: shortest + 2), but it can be shortest + 1 when the graph has an odd cycle nearby.

Finally convert the edge count into time by simulating: before each edge, if the clock is in a red phase (`(t / change)` is odd), wait until the next multiple of `change`; then add `time`.

## Steps

1. Build the adjacency list.
2. BFS from vertex 1 with states `(vertex, steps)`; for a neighbour with `steps + 1`:
   - smaller than `first[v]`: set `first[v]`, enqueue;
   - strictly between `first[v]` and `second[v]`: set `second[v]`, enqueue.
3. Simulate `second[n]` edges with the light rule and return the clock.

## Complexity

- **Time:** O(n + e) for the BFS (each vertex is queued at most twice) plus O(n) for the simulation.
- **Space:** O(n + e).
