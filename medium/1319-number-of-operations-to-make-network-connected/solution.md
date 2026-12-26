# 1319. Number of Operations to Make Network Connected

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Computers `0..n-1` are linked by cables. One move unplugs any cable and plugs it between two other computers. Return the fewest moves that make all computers reachable from each other, or `-1` if it cannot be done.

## Idea

Two facts settle it:

- Any connected graph on `n` nodes has at least `n - 1` edges. With fewer cables the answer is `-1`, no matter how they are moved.
- With at least `n - 1` cables, the graph has `c` components and enough redundant cables (ones inside a cycle) to spend. Each move can join two components, and no move can join more, so the answer is exactly `c - 1`.

So the whole problem reduces to counting connected components, which Union-Find does in near-linear time.

## Steps

1. If `len(connections) < n - 1`, return `-1`.
2. Start a Union-Find with `n` singletons and `components = n`.
3. For each cable, union its endpoints; when two different roots merge, decrement `components`.
4. Return `components - 1`.

## Complexity

- **Time:** O(n + m * alpha(n)), where m is the number of cables.
- **Space:** O(n) for the parent array.
