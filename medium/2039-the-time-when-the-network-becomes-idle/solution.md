# 2039. The Time When the Network Becomes Idle

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/the-time-when-the-network-becomes-idle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Server 0 is the master; every other server sends it a message at time 0, which travels along shortest paths (one edge per second) and gets a reply back the same way. Until its reply arrives, server `i` resends every `patience[i]` seconds. Find the first second at which no message is in transit any more.

## Idea

Each data server works on its own, so only two numbers matter for server `i`: its shortest distance `d` to the master (one BFS from server 0 gives all of them, since edges are unweighted) and its patience `p`. The first reply arrives at time `rtt = 2d`. Resends happen at `p, 2p, ...` strictly before `rtt`, so the last message is sent at `((rtt - 1) // p) * p`, and its reply lands `rtt` seconds later. The network is idle one second after the latest such arrival over all servers.

## Steps

1. Build the adjacency list and run BFS from server 0 to get `dist`.
2. For each server `i >= 1`: `rtt = 2 * dist[i]`, `last = (rtt - 1) // patience[i] * patience[i]`, finish time `last + rtt`.
3. Return the maximum finish time plus 1.

## Complexity

- **Time:** O(n + E) for the BFS and the final pass.
- **Space:** O(n + E) for the graph and the queue.
