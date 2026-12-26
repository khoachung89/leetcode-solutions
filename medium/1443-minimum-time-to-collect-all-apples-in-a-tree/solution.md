# 1443. Minimum Time to Collect All Apples in a Tree

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting at vertex 0 of an undirected tree, walk along edges (one second each) to visit every vertex that has an apple, and come back to vertex 0. Return the shortest total time.

## Idea

Root the tree at 0. An edge from a vertex `v` up to its parent must be walked if and only if the subtree of `v` contains an apple: then we have to go down into it and come back, and the shortest tour walks such an edge exactly twice. Edges above apple-free subtrees are never needed.

So the answer is `2 *` (number of non-root vertices whose subtree has an apple). Compute "subtree has an apple" bottom-up: a vertex needs its edge if it has an apple itself or any child needs its edge.

The edges are not guaranteed to point from parent to child, so we first root the tree with a BFS from 0 and then process the vertices in reverse BFS order (children before parents), which avoids recursion on long paths.

## Steps

1. Build the adjacency list.
2. BFS from 0 to get an order and each vertex's parent.
3. Copy `hasApple` into `need`.
4. Walk the order backwards, skipping the root: if `need[v]`, add 2 and set `need[parent[v]] = true`.
5. Return the sum.

## Complexity

- **Time:** O(n).
- **Space:** O(n).
