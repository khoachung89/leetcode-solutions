# 2003. Smallest Missing Genetic Value in Each Subtree

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Tree, Depth-First Search, Union-Find · [Problem on LeetCode](https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rooted tree is given by a parent array, and every node carries a distinct positive value. For each node, report the smallest positive integer that does not appear among the values of its subtree.

## Idea

Values are distinct, so the value 1 sits on exactly one node `p`. Any subtree that does not contain `p` is missing 1, so its answer is 1. The only subtrees containing `p` are those of `p` and its ancestors, a single path to the root. Walking up that path, each subtree contains the previous one, so the set of values only grows and the smallest missing value only rises. We can therefore keep one global "seen" set and one pointer `missing` that never moves backwards. At each ancestor we only need to add the nodes that were not already added, so over the whole walk every node is visited once.

## Steps

1. Set every answer to 1. If no node holds 1, return.
2. Build child lists from the parent array.
3. Starting at `p`, repeat until past the root:
   - Run an iterative DFS from the current node, skipping nodes already visited, and mark each value as seen.
   - Advance `missing` while `seen[missing]` is true; store it as the current node's answer.
   - Move to the parent.

## Complexity

- **Time:** O(n + V), where V is the largest value: each node is added once and `missing` only increases.
- **Space:** O(n + V) for child lists, visited flags and the seen array.
