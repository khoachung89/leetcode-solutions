# 1192. Critical Connections in a Network

**Difficulty:** Hard · **Tags:** Depth-First Search, Graph Theory, Biconnected Component, Bridge (Graph) · [Problem on LeetCode](https://leetcode.com/problems/critical-connections-in-a-network/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an undirected connected network of `n` servers, list every connection whose removal would split the network into pieces that can no longer reach each other. These are the bridges of the graph; any order is accepted.

## Idea

Tarjan's bridge algorithm. Run a DFS and stamp each node with its discovery time `disc`. Let `low[u]` be the smallest discovery time reachable from `u`'s DFS subtree using tree edges downward plus at most one back edge (never going back along the edge used to enter `u`). A tree edge `p - u` is a bridge exactly when `low[u] > disc[p]`: nothing in `u`'s subtree has another way up to `p` or above, so cutting the edge isolates the subtree.

The DFS is written with an explicit stack because `n` can reach 100,000, deep enough to overflow recursion in some languages.

## Steps

1. Build adjacency lists storing `(neighbour, edge id)`.
2. For each unvisited node start a DFS; on entering a node set `disc = low = timer++`.
3. When looking at edge `e` to `v` from `u`: skip it if it is the edge used to enter `u`; if `v` is new, descend; otherwise update `low[u] = min(low[u], disc[v])`.
4. When `u` is finished, return to its parent `p`: set `low[p] = min(low[p], low[u])`, and if `low[u] > disc[p]` record `[p, u]` as a bridge.
5. Return all recorded bridges.

## Complexity

- **Time:** O(n + e), each node and edge is handled a constant number of times.
- **Space:** O(n + e) for the adjacency lists, the arrays and the stack.
