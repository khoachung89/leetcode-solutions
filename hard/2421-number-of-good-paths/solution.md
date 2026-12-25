# 2421. Number of Good Paths

**Difficulty:** Hard · **Tags:** Array, Hash Table, Tree, Union-Find, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-good-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a tree has a value. A path is good when its two end nodes have the same value and no node on it has a larger value than the ends. Count the good paths, treating a path and its reverse as one and counting every single node as a path of its own.

## Idea

Fix a value `v`. Two nodes of value `v` form a good path exactly when the tree path between them uses only nodes with value `<= v`. Since a tree has one path between any two nodes, this is the same as saying both nodes lie in one connected component of the forest made of all nodes with value `<= v`.

So switch nodes on in increasing order of value and maintain the components with Union-Find. When the turn of value `v` comes, first join each node of value `v` with its neighbours that are already on (value `<= v`). Then group the value-`v` nodes by their component root: a component holding `c` of them contributes `c * (c - 1) / 2` pairs. Single nodes add `n` in total.

Processing all nodes of one value before counting matters: two equal nodes may only connect through each other's edges.

## Steps

1. Build the adjacency list and a Union-Find over all nodes.
2. Sort nodes by value; set `answer = n`.
3. For each block of nodes with the same value `v`:
   - for every node `u` in the block and neighbour `w` with `vals[w] <= v`, union `u` and `w`;
   - count block nodes per component root and add `c * (c - 1) / 2` for each count `c`.
4. Return `answer`.

## Complexity

- **Time:** O(n log n) for the sort, plus near-linear Union-Find work over the `n - 1` edges.
- **Space:** O(n).
