# 2959. Number of Possible Sets of Closing Branches

**Difficulty:** Hard · **Tags:** Bit Manipulation, Graph Theory, Heap (Priority Queue), Enumeration, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Some branches (nodes of a weighted undirected graph) may be closed. Count the sets of branches to close such that, among the branches left open, every pair is connected by a path through open branches of length at most `maxDistance`.

## Idea

There are at most 10 branches, so there are at most 1024 possible sets of open branches. For each set, run Floyd-Warshall using only open branches as endpoints and intermediates, then check every pair of open branches. Parallel roads are reduced to the cheapest one first. The empty set and any single branch are always valid.

## Steps

1. Build the base distance matrix, keeping only the lightest road between each pair.
2. For each bitmask of open branches, copy the matrix, set the diagonal of open branches to 0 and run Floyd-Warshall over open branches only.
3. Count the mask if every distance between open branches is at most `maxDistance`.

## Complexity

- **Time:** O(2^n * n^3), about 1e6 steps for n = 10.
- **Space:** O(n^2) for the distance matrix.
