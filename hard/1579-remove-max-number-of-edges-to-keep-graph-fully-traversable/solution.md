# 1579. Remove Max Number of Edges to Keep Graph Fully Traversable

**Difficulty:** Hard · **Tags:** Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A graph has edges usable only by Alice (type 1), only by Bob (type 2), or by both (type 3). Delete as many edges as possible so that each of the two can still reach every node; return that count, or `-1` if one of them cannot reach every node even with all edges.

## Idea

Removing the most edges means keeping the fewest. Each person needs a spanning tree of `n - 1` edges over the edges they may use. A shared edge counts for both trees at once, so it is never worse to take a useful shared edge than a private one: build both spanning forests with shared edges first (keeping a shared edge if it joins two components for Alice or for Bob), then fill the gaps with private edges. This is Kruskal with all edges of equal weight and a priority on shared ones.

Two union-find structures track Alice's and Bob's components. An edge is kept exactly when it merged something; everything else can go.

## Steps

1. Create a union-find for Alice and one for Bob, each with `n` components.
2. For every type 3 edge, union it in both; count it as kept if either union merged two components.
3. For every type 1 edge, union it in Alice's; for every type 2 edge, in Bob's; count each successful merge as kept.
4. If either structure still has more than one component, return `-1`.
5. Otherwise return `edges.length - kept`.

## Complexity

- **Time:** O(E · α(n)) for the union-find operations.
- **Space:** O(n) for the two parent arrays.
