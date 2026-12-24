# 3108. Minimum Cost Walk in Weighted Graph

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-walk-in-weighted-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an undirected weighted graph, the cost of a walk (edges and vertices may repeat) is the bitwise AND of the weights of the edges it uses. For each query `[s, t]`, report the smallest cost of a walk from `s` to `t`, or `-1` if no walk exists.

## Idea

AND can only clear bits, so using more edges never makes the cost larger. Because a walk may repeat edges, a walk from `s` to `t` can detour through every edge of their connected component and come back. Its cost is then the AND of all weights in the component, and no walk can do better, since any walk's cost is an AND of a subset of those weights, which is at least the AND of all of them. So the answer for a query is just the AND of its component, or `-1` when the endpoints lie in different components.

## Steps

1. Union the endpoints of every edge in a disjoint-set structure.
2. For each component root keep `and = -1` (all bits set); AND each edge's weight into its root.
3. For each query: if `s == t` answer 0 (the empty walk), if the roots differ answer `-1`, otherwise answer the root's AND.

## Complexity

- **Time:** O((n + m + q) α(n)).
- **Space:** O(n).
