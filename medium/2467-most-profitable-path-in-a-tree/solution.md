# 2467. Most Profitable Path in a Tree

**Difficulty:** Medium · **Tags:** Array, Tree, Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/most-profitable-path-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a tree rooted at node 0, every node has a gate with a price (negative) or reward (positive). Alice walks from the root down to some leaf, while Bob walks from his node up to the root at the same speed. The first to reach a gate takes its full amount; if they arrive at the same second they split it. Find the best net income Alice can get.

## Idea

Bob's route is fixed: the unique path from his node to the root. Root the tree at 0 with a BFS to get every node's parent and depth. Walking from Bob up through the parents gives the second `bobTime[v]` at which he reaches each node on his path; all other nodes he never visits.

Alice reaches node `v` exactly at second `depth[v]`. So, at node `v`:

- `depth[v] < bobTime[v]`: Alice is first and gets `amount[v]`;
- equal: they meet and she gets half (the amounts are even);
- `depth[v] > bobTime[v]`: Bob already opened it, she gets 0.

Each node's gain depends only on the node, so Alice's income at `v` is her income at the parent plus that gain. Processing nodes in BFS order computes it top-down; the answer is the maximum over leaves (non-root nodes with one neighbour). Everything is iterative, so a chain of 10^5 nodes is safe.

## Steps

1. Build the adjacency list.
2. BFS from node 0, recording `parent`, `depth` and the visiting order.
3. Walk from `bob` to the root through `parent`, setting `bobTime` to 0, 1, 2, ...
4. In BFS order, set `income[v] = income[parent] + gain(v)` with the three rules above.
5. Return the largest `income` among the leaves.

## Complexity

- **Time:** O(n): one BFS, one walk up Bob's path and one pass over the nodes.
- **Space:** O(n) for the graph and the arrays.
