# 2867. Count Valid Paths in a Tree

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Tree, Depth-First Search, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/count-valid-paths-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The nodes of a tree are labelled `1..n`. Count the unordered pairs `(a, b)`, `a != b`, whose tree path contains exactly one node with a prime label.

## Idea

Delete every prime node. The tree falls apart into components made only of non-prime nodes; within a component a path has zero primes. A valid path holds exactly one prime `p`, so it must be `p` itself plus pieces of the components hanging off `p`:

- `p` to any node of an adjacent non-prime component: `size` paths per component;
- a node of one adjacent component to a node of a different one, passing through `p`: `size_1 · size_2` for each pair of components.

Two different neighbours of `p` always lie in different components (the tree has no cycle once `p` is removed), so each path is counted once. Processing the neighbours in turn with a running total `seen`, each component of size `s` adds `s · (seen + 1)`.

A sieve finds the primes up to `n`, and union-find over the edges whose two ends are both non-prime gives each component's size.

## Steps

1. Sieve of Eratosthenes up to `n` (1 is not prime).
2. Union-find: join `u` and `v` for every edge with two non-prime ends, tracking component sizes.
3. For every prime `p`, walk its non-prime neighbours `v`: `s = size[find(v)]`, `total += s · (seen + 1)`, `seen += s`.
4. Return `total` (64-bit: it can reach about `n²/2`).

## Complexity

- **Time:** O(n log log n) for the sieve plus nearly O(n) for union-find and the neighbour scan.
- **Space:** O(n).
