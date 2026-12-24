# 3910. Count Connected Subgraphs with Even Node Sum

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A small undirected graph (at most 13 nodes) has a 0 or 1 on every node. Count the non-empty node sets that induce a connected subgraph and whose values add up to an even number.

## Idea
With `n <= 13` there are at most 8191 non-empty subsets, so we can test each one. Store each node's neighbours as a bitmask; then both checks are bit operations:
- **parity:** the sum is even exactly when the subset contains an even number of 1-nodes, i.e. `popcount(mask & ones)` is even (cheap, so do it first);
- **connectivity:** flood fill restricted to the subset: start from its lowest node, repeatedly add `adj[node] & mask` for the nodes on the frontier, and compare what was reached with `mask`.

## Steps
1. Build `adj[i]` (neighbour bitmask) and `ones` (bitmask of 1-valued nodes).
2. For every `mask` from 1 to `2^n - 1`: skip it if `popcount(mask & ones)` is odd.
3. Flood fill inside `mask` from its lowest set bit; count `mask` when everything was reached.

## Complexity
- **Time:** O(2^n · n): each flood fill visits each node of the subset once.
- **Space:** O(n).
