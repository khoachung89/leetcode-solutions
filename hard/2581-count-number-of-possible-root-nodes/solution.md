# 2581. Count Number of Possible Root Nodes

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-possible-root-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We have an undirected tree with nodes `0..n-1` and a list of guesses, each claiming that `u` is the parent of `v` (the guessed pairs are adjacent in the tree). For every choice of root, some guesses are right. Count how many roots make at least `k` guesses right.

## Idea

Trying each root separately and walking the whole tree costs O(n^2), too slow for 10^5 nodes.

The key observation: a guess `(u, v)` is right for a root `r` exactly when the edge `u-v` is oriented from `u` to `v`, i.e. `u` is closer to `r`. If we move the root from `u` to its neighbour `v`, **only the edge `u-v` changes direction**; every other edge keeps its orientation. So

`correct(v) = correct(u) - [guess (u, v) exists] + [guess (v, u) exists]`.

That is the rerooting technique: compute the answer for one root (node 0) with one traversal, then push it to every other node in a second traversal in top-down order, each step in O(1) with a hash set of guesses. Both traversals are iterative (BFS order) to avoid deep recursion on a path-shaped tree.

## Steps

1. Build the adjacency list and a hash set of the `(parent, child)` guesses.
2. BFS from 0 to get `parent[]` and a top-down order. Count the guesses `(parent[v], v)` that are in the set: that is `correct[0]`.
3. Walk the order; for each `v != 0` with parent `u`, set `correct[v] = correct[u] - [(u, v) guessed] + [(v, u) guessed]`.
4. Count the nodes with `correct[v] >= k`.

## Complexity

- **Time:** O(n + g), where `g` is the number of guesses.
- **Space:** O(n + g).
