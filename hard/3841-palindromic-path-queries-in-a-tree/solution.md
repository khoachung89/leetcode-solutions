# 3841. Palindromic Path Queries in a Tree

**Difficulty:** Hard · **Tags:** Array, String, Divide and Conquer, Bit Manipulation, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/palindromic-path-queries-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A tree has one letter per node. Process a list of commands: either change the letter of a node, or ask whether the letters on the path between two nodes can be rearranged into a palindrome. Return the answers to the questions in order.

## Idea
Letters can form a palindrome exactly when at most one letter occurs an odd number of times, so only the **parity mask** (26 bits) of the path matters, and masks combine with XOR.

Let `X(v)` be the XOR of the masks on the path root -> `v`. For the path `u`..`v` with lowest common ancestor `w`, everything above `w` cancels: `mask = X(u) ^ X(v) ^ bit(w)` (the letter of `w` was cancelled twice, so add it back).

Changing the letter of node `u` changes `X` for every node in `u`'s subtree. With an Euler tour the subtree is a contiguous range `[tin[u], tout[u]]`, so this is a *range XOR update, point query*: a Fenwick tree over XOR differences (apply the delta at `tin[u]` and at `tout[u] + 1`; a prefix XOR gives the point value). The LCA comes from binary lifting.

## Steps
1. Iterative DFS from node 0: parent, depth, `tin`, `tout`.
2. Build the binary-lifting table.
3. For each node, XOR its letter bit onto its subtree range in the Fenwick tree.
4. `update u c`: XOR `bit(old) ^ bit(c)` onto the subtree of `u`.
5. `query u v`: `w = lca(u, v)`, `mask = X(u) ^ X(v) ^ bit(s[w])`; the answer is `mask & (mask - 1) == 0`.

## Complexity
- **Time:** O((n + q) log n).
- **Space:** O(n log n) for the lifting table.
