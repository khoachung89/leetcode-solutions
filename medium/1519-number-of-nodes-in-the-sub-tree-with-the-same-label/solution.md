# 1519. Number of Nodes in the Sub-Tree With the Same Label

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Counting, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A tree rooted at node 0 is given as an undirected edge list, and every node carries a lowercase letter. For each node, report how many nodes inside its own subtree (itself included) carry the same letter.

## Idea
During a DFS, every node of `v`'s subtree is finished after `v` is entered and before `v` is left. So keep one global counter per letter that is bumped when a node is left. The answer for `v` is the counter of `v`'s letter when we leave `v` minus its value when we entered `v`: the difference counts exactly the subtree's nodes with that letter. No per-node arrays of 26 counts are needed.

The tree can be a path of 10^5 nodes, so the DFS uses an explicit stack (push `v` to enter, `~v` to leave) instead of recursion.

## Steps
1. Build the adjacency list from the edges (in both directions, since the edges are undirected).
2. Push the root. Pop `v`:
   - if `v >= 0`: mark it visited, store `before[v] = cnt[label(v)]`, push `~v`, then push every unvisited neighbour;
   - otherwise `v = ~v`: do `cnt[label(v)] += 1` and set `ans[v] = cnt[label(v)] - before[v]`.
3. Return `ans`.

## Complexity
- **Time:** O(n), each node is entered and left once and each edge is looked at twice.
- **Space:** O(n) for the adjacency list, the stack and the arrays.
