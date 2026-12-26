# 437. Path Sum III

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/path-sum-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the downward paths in a binary tree (from some node to one of its descendants, not necessarily starting at the root or ending at a leaf) whose values add up to a target.

## Idea

On the root-to-node path, a downward path ending at the current node is a suffix of that path. Its sum is `prefix(current) - prefix(some ancestor)`. So the number of good paths ending here is the number of ancestors' prefix sums (including the empty prefix 0) equal to `prefix(current) - target`: the same trick as counting subarrays with a given sum, applied along the path. Keep a hash map of prefix-sum counts for the current path, add the node's prefix on the way down and remove it on the way back up.

## Steps

1. Start with `seen = {0: 1}`.
2. DFS; at a node compute `total = above + node.val`.
3. Add `seen[total - target]` to the answer, then increment `seen[total]`.
4. Recurse into both children with `total`, then decrement `seen[total]`.

Sums can exceed 32 bits (values up to 1e9), so C# uses `long`. The Python version uses an explicit stack to avoid the recursion limit on a deep chain.

## Complexity

- **Time:** O(n).
- **Space:** O(h) for the path and the map, where h is the height (O(n) worst case).
