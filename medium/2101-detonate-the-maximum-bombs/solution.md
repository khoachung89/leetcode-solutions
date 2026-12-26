# 2101. Detonate the Maximum Bombs

**Difficulty:** Medium · **Tags:** Array, Math, Depth-First Search, Breadth-First Search, Graph Theory, Geometry · [Problem on LeetCode](https://leetcode.com/problems/detonate-the-maximum-bombs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each bomb has a center and a blast radius; a bomb that explodes sets off every bomb whose center lies within its radius, and those keep the chain going. Pick one bomb to light and report the largest number of bombs that can end up exploding.

## Idea

Turn the bombs into a directed graph: an edge from `i` to `j` means `j`'s center is within `i`'s radius. The relation is not symmetric, because a big bomb can reach a small one that cannot reach back. Lighting bomb `s` explodes exactly the nodes reachable from `s`, so run a DFS from every bomb and keep the largest reachable count. Compare squared distances with the squared radius to stay in integers (and use 64-bit values where `int` would overflow).

## Steps

1. For every ordered pair `(i, j)`, add the edge `i -> j` if `(xi - xj)^2 + (yi - yj)^2 <= ri^2`.
2. For each start `s`, run an iterative DFS with a fresh `seen` array and count the visited nodes.
3. Return the maximum count.

## Complexity

- **Time:** O(n^3) in the worst case: building the graph is O(n^2), and each of the `n` searches touches up to O(n^2) edges.
- **Space:** O(n^2) for the adjacency lists.
