# 2476. Closest Nodes Queries in a Binary Search Tree

**Difficulty:** Medium · **Tags:** Array, Binary Search, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For every query value, report the largest tree value not above it and the smallest tree value not below it, using `-1` when no such value exists.

## Idea
The tree is not guaranteed to be balanced, so walking it once per query can cost O(height) = O(n) each. Instead flatten the BST once with an in-order traversal, which yields a sorted array, and answer every query with one binary search for the first value `>= q`. The floor is either that value (when it equals `q`) or the element just before it.

## Steps
1. Traverse the tree in order (iteratively, to avoid deep recursion on a skewed tree) and collect the values; they come out sorted.
2. For each query `q`, binary search the first index `i` with `vals[i] >= q`.
3. If `vals[i] == q`, the answer is `[q, q]`.
4. Otherwise the floor is `vals[i - 1]` (or `-1` if `i == 0`) and the ceiling is `vals[i]` (or `-1` if `i == n`).

## Complexity
- **Time:** O(n + m log n) for n nodes and m queries.
- **Space:** O(n) for the sorted values and the traversal stack.
