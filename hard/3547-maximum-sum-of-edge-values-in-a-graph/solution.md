# 3547. Maximum Sum of Edge Values in a Graph

**Difficulty:** Hard · **Tags:** Math, Greedy, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A connected undirected graph has `n` nodes and every node has at most two neighbours. Give the nodes the values `1 .. n`, each once, so that the sum over all edges of the product of the two endpoint values is as large as possible, and return that sum.

## Idea

A connected graph with degrees at most 2 is either a simple path (`n - 1` edges) or a single cycle (`n` edges), so only the shape matters, not the labels.

Large values should sit next to large values, and each node has only two neighbours. The best arrangement is a zigzag around the maximum: put `n` in the middle, `n - 1` and `n - 2` on its two sides, then `n - 3` next to `n - 1`, `n - 4` next to `n - 2`, and so on, alternating sides. Every value then neighbours the values just above it, which is the exchange-argument optimum. The two ends hold the two smallest values (1 and 2).

- For a cycle, the ends are joined as well.
- For a path, the same line without the end-to-end edge is optimal: the edge it drops is the cheapest one, `1 * 2`.

(A brute force over all labelings for `n <= 8` agrees with this construction for both shapes.)

## Steps

1. Build the order: values `n - 1, n - 2, ..., 1` go alternately to the right and left of `n`.
2. Sum the products of neighbours along the line.
3. If the graph has `n` edges (a cycle), add the product of the two ends.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the arrangement. The result needs 64-bit integers (up to about 4 * 10^13 for `n = 5 * 10^4`).
