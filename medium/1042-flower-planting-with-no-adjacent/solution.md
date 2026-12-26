# 1042. Flower Planting With No Adjacent

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Graph Coloring · [Problem on LeetCode](https://leetcode.com/problems/flower-planting-with-no-adjacent/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are `n` gardens joined by two-way paths, and no garden touches more than three paths. Give each garden one of four flower types so that any two gardens linked by a path get different types. Return any such assignment.

## Idea

Graph coloring is hard in general, but here the degree bound does all the work: a garden has at most 3 neighbours, so they can block at most 3 of the 4 types, and at least one type is always free. That means a plain greedy pass never gets stuck: visit the gardens in any order and give each one the smallest type none of its already-planted neighbours uses. No backtracking, no BFS/DFS order needed.

Many assignments are valid, so the tests judge the result with the `gardenColors` validator (length `n`, values in `1..4`, the ends of every path differ).

## Steps

1. Build an adjacency list (convert the 1-based garden numbers to 0-based indexes).
2. For each garden `g` in order, collect the types of its neighbours (unplanted ones read as 0).
3. Assign `g` the smallest type in `1..4` not in that set.

## Complexity

- **Time:** O(n + p), where p is the number of paths: each garden checks at most 3 neighbours and 4 types.
- **Space:** O(n + p) for the adjacency list.
