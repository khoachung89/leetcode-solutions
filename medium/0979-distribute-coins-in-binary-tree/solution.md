# 979. Distribute Coins in Binary Tree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/distribute-coins-in-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a binary tree holds some coins, and the total equals the number of nodes. One move carries a single coin across one edge (parent to child or child to parent). Return the fewest moves that leave exactly one coin on every node.

## Idea

Think per edge instead of per coin. Cut the edge between a node and its parent: the subtree below has `coins - nodes` extra coins (negative when it is short). Exactly that many coins must cross this edge, upward if positive, downward if negative, and no optimal plan moves more than that across it. So the answer is the sum over all edges of `|excess(subtree)|`.

The excess of a subtree is easy to compute bottom-up: `excess(node) = node.val - 1 + excess(left) + excess(right)`, with 0 for an empty child. A post-order DFS returns the excess and, at each node, adds `|excess(left)| + |excess(right)|` for its two child edges.

## Steps

1. `moves = 0`.
2. DFS(node): return 0 for null; get `l = DFS(left)`, `r = DFS(right)`; `moves += |l| + |r|`; return `node.val - 1 + l + r`.
3. Call DFS(root) and return `moves` (the root's own excess is 0).

## Complexity

- **Time:** O(n).
- **Space:** O(h) recursion depth, where `h` is the tree height (at most 100 here).
