# 797. All Paths From Source to Target

**Difficulty:** Medium · **Tags:** Backtracking, Depth-First Search, Breadth-First Search, Graph Theory, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/all-paths-from-source-to-target/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A directed acyclic graph on nodes `0 .. n-1` is given as adjacency lists. List every path from node 0 to node `n - 1` (the paths may be returned in any order).

## Idea

We must output every path, so the work is at least the size of the output; the goal is just to generate each path once without waste. A depth-first search that keeps the current path on a stack does exactly that: step to a neighbour, recurse, then step back (backtrack). Because the graph has no cycles, no visited set is needed: a path can never revisit a node, and the search always terminates.

## Steps

1. Start with `path = [0]` and call `dfs(0)`.
2. In `dfs(u)`: if `u == n - 1`, save a copy of `path` and return.
3. Otherwise, for each neighbour `v`: push `v`, call `dfs(v)`, pop `v`.
4. Return the saved paths.

## Complexity

- **Time:** O(2ⁿ · n) in the worst case: a DAG can have up to 2ⁿ⁻² paths from 0 to n-1, each copied in O(n).
- **Space:** O(n) for the recursion and current path, plus the output.
