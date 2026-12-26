# 2265. Count Nodes Equal to Average of Subtree

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each node of a binary tree, take the average of all values in its subtree (the node included), rounded down. Count the nodes whose own value equals that average.

## Idea

Recomputing every subtree from scratch costs O(n²) on a chain. But an average only needs a sum and a size, and both combine from the children: `sum = left.sum + right.sum + val`, `size = left.size + right.size + 1`. A post-order DFS that returns the pair `(sum, size)` gets every node's average in one pass, checking `sum // size == val` on the way back up.

Values are non-negative, so integer division rounds down in every language. A tree can be a chain of 1000 nodes, so the Python version raises its recursion limit.

## Steps

1. `dfs(null)` returns `(0, 0)`.
2. For a node, combine the two children's pairs with the node's value.
3. If `sum // size == val`, increase the counter.
4. Return the pair to the parent; the answer is the counter after `dfs(root)`.

## Complexity

- **Time:** O(n).
- **Space:** O(h) for the recursion, where h is the tree's height.
