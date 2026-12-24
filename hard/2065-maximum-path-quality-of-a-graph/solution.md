# 2065. Maximum Path Quality of a Graph

**Difficulty:** Hard · **Tags:** Array, Backtracking, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-path-quality-of-a-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an undirected weighted graph, walk from node 0 and come back to node 0 within a time budget, revisiting nodes and edges freely. The score of a walk is the sum of the values of the distinct nodes it touches; return the best score.

## Idea

The constraints are what make this solvable: every edge costs at least 10 and the budget is at most 100, so a walk has at most 10 edges, and each node has at most 4 edges. That caps the search at about 4^10 walks, so plain backtracking over all walks is fast. Keep a visit counter per node so a node's value is added only on its first visit and removed correctly when we back out.

## Steps

1. Build an adjacency list.
2. DFS from node 0 with the remaining time and the current score; mark node 0 as visited once.
3. Whenever the DFS stands on node 0, update the best score.
4. For each neighbour whose edge fits in the remaining time: add its value if its counter is 0, bump the counter, recurse, then lower the counter again.
5. Return the best score.

## Complexity

- **Time:** O(d^L), where `d <= 4` is the maximum degree and `L <= maxTime / 10` the longest walk.
- **Space:** O(n + e) for the graph plus O(L) recursion depth.
