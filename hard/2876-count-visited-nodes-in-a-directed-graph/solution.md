# 2876. Count Visited Nodes in a Directed Graph

**Difficulty:** Hard · **Tags:** Dynamic Programming, Depth-First Search, Graph Theory, Topological Sort, Memoization, Kosaraju's Algorithm, Tarjan's SCC Algorithm · [Problem on LeetCode](https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every node has exactly one outgoing edge (to `edges[i]`, never itself). Starting from each node and following edges until a node repeats, count how many distinct nodes are visited. Return that count for every start.

## Idea

A graph where each node has out-degree 1 is a *functional graph*: every component is one cycle with trees hanging into it. From a node on a cycle you see exactly the cycle; from a tree node you see the path down to the cycle plus the whole cycle. So:

- for a cycle node, the answer is the cycle length;
- for a tree node `u`, the answer is `1 + ans[edges[u]]`.

To tell the two apart, repeatedly remove nodes with in-degree 0 (Kahn's algorithm). Tree nodes all get removed; cycle nodes never reach in-degree 0. The removal order also helps: a node is removed before its successor, so walking that order backwards computes each tree node after the node it points to.

## Steps

1. Count in-degrees and run Kahn's algorithm, recording the removal order.
2. Nodes with in-degree still above 0 lie on cycles. For each such node not yet handled, walk its cycle, measure its length, and assign that length to every node on it.
3. Walk the removal order backwards and set `ans[u] = ans[edges[u]] + 1`.

## Complexity

- **Time:** O(n): each node is removed at most once and each cycle is walked once.
- **Space:** O(n) for the in-degrees, the order and the answer.
