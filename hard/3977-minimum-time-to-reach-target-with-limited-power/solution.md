# 3977. Minimum Time to Reach Target With Limited Power

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Graph Theory, Heap (Priority Queue), Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A signal walks a directed graph from `source` to `target`. Leaving node `u` costs `cost[u]` power (allowed only if enough is left) and each edge takes some time. Return the least arrival time at `target` and, among the walks with that time, the most power left over; `[-1, -1]` if the target cannot be reached.

## Idea

The remaining power must be part of the state, because a slower arrival with more power may lead further. A state is `(p, v)`: standing at `v` with exactly `p` power. Every move lowers `p` by at least 1, so the state graph has no cycles once ordered by `p`: process power levels from `power` down to 1, and from each reachable state relax every edge leaving it. No priority queue is needed; it is a DP over a DAG with `(power + 1) · n` states and `power · m` transitions (about 10^6 each at the limits).

`dist[p][target]` then holds the fastest arrival with exactly `p` left. The answer time is the minimum over `p`; scanning `p` from high to low and only replacing on a strictly smaller time keeps the largest power among ties. When `source == target` the empty walk gives `[0, power]`. Times can reach about 10^12, so use 64-bit values.

## Steps

1. `dist[power][source] = 0`, everything else infinite.
2. For `p = power .. 1`, for each edge `(u, v, t)`: if `dist[p][u]` is finite and `p ≥ cost[u]`, relax `dist[p - cost[u]][v]` with `dist[p][u] + t`.
3. Scan `p` from `power` down to 0 for the smallest `dist[p][target]`, keeping the first (largest) `p` that reaches it.
4. Return `[time, p]`, or `[-1, -1]` if all are infinite.

## Complexity

- **Time:** O(power · (n + m)).
- **Space:** O(power · n).
