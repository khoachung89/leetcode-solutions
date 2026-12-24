# 2097. Valid Arrangement of Pairs

**Difficulty:** Hard · **Tags:** Array, Depth-First Search, Graph Theory, Eulerian Circuit, Eulerian Path, Semi-Eulerian Graph · [Problem on LeetCode](https://leetcode.com/problems/valid-arrangement-of-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get a list of pairs `[start, end]`. Put all of them in an order where the end of each pair equals the start of the next. Such an order is guaranteed to exist; return any one.

## Idea

Read every pair as a directed edge `start -> end`. An arrangement is then a walk that uses every edge exactly once: an Eulerian path. Two facts finish the problem:

- **Where to start.** In an Eulerian path every node is entered as often as it is left, except the first node (one extra exit) and the last (one extra entry). So start at the node whose out-degree exceeds its in-degree by one. If no such node exists the path is a circuit and any node with an edge works, for example the first pair's start.
- **How to walk.** Hierholzer's algorithm: follow unused edges from the current node, pushing nodes on a stack. When a node has no unused edge left, pop it onto the output. A dead end may be reached before all edges are used; the stack then backs up and side loops are spliced in automatically. The output, reversed, lists the nodes of the path, and consecutive nodes give the pairs.

## Steps

1. Build an adjacency list and, for every node, `out - in`.
2. Pick `start`: the node with `out - in = 1`, or the first pair's start if none.
3. Push `start`. While the stack is not empty: if the top node has an unused edge, remove it and push its target; otherwise pop the node onto `path`.
4. Reverse `path` and return `[path[i], path[i + 1]]` for each `i`.

## Complexity

- **Time:** O(E), every edge is pushed and popped once (plus hashing of node values).
- **Space:** O(E) for the graph, the stack and the path.

## Tests

Several orders can be valid, so the tests use the `validArrangement` validator: the result must hold exactly the given pairs (duplicates counted) and chain end to start. Extra cases cover a single self-loop, repeated pairs, self-loops inside a path, values up to 10^9, a path whose start is not the first pair, and a random 3000-edge walk on 41 nodes.
