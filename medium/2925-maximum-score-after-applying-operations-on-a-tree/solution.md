# 2925. Maximum Score After Applying Operations on a Tree

**Difficulty:** Medium · **Tags:** Dynamic Programming, Tree, Depth-First Search, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a tree rooted at 0 holds a positive value. Taking a node adds its value to the score and sets it to zero. The tree must stay "healthy": every path from the root down to a leaf must still contain at least one non-zero node. Find the largest score.

## Idea

Turn it around: instead of maximising what we take, minimise what we leave. The score is `total - left`, and what is left must cut every root-to-leaf path.

Let `keep[u]` be the smallest total value that must stay inside the subtree of `u` so that every path from `u` to a leaf below it still has a non-zero node.

- A leaf must keep itself: `keep[leaf] = values[leaf]`.
- An inner node either keeps itself (then everything below can be taken), or is taken and every child subtree must look after itself: `keep[u] = min(values[u], sum of keep[c])`.

The answer is `sum(values) - keep[0]`. Values are positive, so leaving a node is always enough to protect its whole subtree. A BFS order processed backwards replaces recursion, which keeps deep, path-shaped trees safe.

## Steps

1. Build the adjacency list and a BFS order with parents from node 0.
2. Walk the order backwards: a node with no children gets `keep = value`, others `min(value, sum of children's keep)`; add the result to the parent's sum.
3. Return the total of all values minus `keep[0]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
