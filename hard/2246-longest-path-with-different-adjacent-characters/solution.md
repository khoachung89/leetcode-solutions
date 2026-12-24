# 2246. Longest Path With Different Adjacent Characters

**Difficulty:** Hard · **Tags:** Array, String, Tree, Depth-First Search, Graph Theory, Topological Sort · [Problem on LeetCode](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rooted tree (root 0) is given by a parent array, and each node carries a letter. Find the number of nodes on the longest path in which no two neighbouring nodes carry the same letter.

## Idea

This is the tree-diameter pattern with a filter on edges. Every path has one highest node `u`; from there it goes down into at most two different child subtrees. So for each node compute `chain(u)`: the most nodes on a valid path that starts at `u` and only goes down. Then:

- `chain(u) = 1 + max chain(v)` over children `v` whose letter differs from `u`'s (an edge with equal letters can simply not be used);
- the best path peaking at `u` has `1 + top1 + top2` nodes, the two largest such child chains.

Children must be finished before their parent. Instead of recursion (which can be 10^5 deep), list the nodes in BFS order from the root and process that list backwards; each node then pushes its finished chain into its parent's two best slots.

## Steps

1. Build child lists from `parent`.
2. Make a BFS order starting at node 0.
3. Walk the order backwards. For node `u`:
   - `chain = 1 + top1[u]`, and update the answer with `1 + top1[u] + top2[u]`;
   - if `u` has a parent `p` with a different letter, insert `chain` into `p`'s `top1` / `top2`.
4. Return the best value (at least 1, a single node).

## Complexity

- **Time:** O(n), every node and edge is handled a constant number of times.
- **Space:** O(n) for the child lists, the order and the two arrays.
