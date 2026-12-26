# 787. Cheapest Flights Within K Stops

**Difficulty:** Medium · **Tags:** Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/cheapest-flights-within-k-stops/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given directed, priced flights between `n` cities, find the cheapest way from `src` to `dst` that makes at most `k` intermediate stops, or `-1` if no such route exists.

## Idea

At most `k` stops means at most `k + 1` flights. Bellman-Ford naturally counts edges: after round `r`, `cost[v]` is the cheapest price of reaching `v` with at most `r` flights, provided every round relaxes edges only from the **previous** round's values. Copying the array before each round enforces that, so a single round can never chain two flights together. Plain Dijkstra fails here because a cheaper but longer route may block a slightly dearer route that still fits within the stop limit.

## Steps

1. `cost[src] = 0`, every other city infinity.
2. Repeat `k + 1` times: copy `cost` to `nxt`; for every flight `u -> v` with price `p`, set `nxt[v] = min(nxt[v], cost[u] + p)`; then `cost = nxt`.
3. Return `cost[dst]`, or `-1` if it is still infinity.

## Complexity

- **Time:** O(k · E), where E is the number of flights.
- **Space:** O(n) for the two cost arrays.
