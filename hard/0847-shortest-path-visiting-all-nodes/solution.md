# 847. Shortest Path Visiting All Nodes

**Difficulty:** Hard · **Tags:** Dynamic Programming, Bit Manipulation, Breadth-First Search, Graph Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/shortest-path-visiting-all-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a small connected undirected graph (at most 12 nodes), find the length of the shortest walk that touches every node at least once. The walk may start and end anywhere and may reuse nodes and edges.

## Idea

A plain BFS over nodes fails because revisiting a node is allowed and often needed: what matters is not only where we are but also which nodes we have already covered. So the true state is the pair *(current node, set of visited nodes)*. With n ≤ 12 the set fits in a bitmask, giving at most n · 2ⁿ ≈ 49 000 states. Every move costs 1, so BFS over these states finds the shortest walk. Since the start is free, put all n states `(v, {v})` into the queue at distance 0 (multi-source BFS); the first time a state's mask contains every node, its distance is the answer.

## Steps

1. If there is one node, return 0.
2. Enqueue `(v, 1 << v)` for every node and mark those states seen.
3. Process the BFS level by level; for each state `(u, mask)` and neighbour `w`, form `mask | (1 << w)`.
4. If the new mask is all ones, return the current level number; otherwise enqueue the new state if unseen.

## Complexity

- **Time:** O(2ⁿ · n²) in the worst case: each of the n · 2ⁿ states scans up to n neighbours.
- **Space:** O(n · 2ⁿ) for the seen table and the queue.
