# 433. Minimum Genetic Mutation

**Difficulty:** Medium · **Tags:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-genetic-mutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Genes are 8-letter strings over `A`, `C`, `G`, `T`. One mutation changes one letter, and every gene reached along the way (except the start) must be in a given bank. Return the fewest mutations from the start gene to the end gene, or `-1` if impossible.

## Idea

Treat each gene as a node and connect two genes that differ in one letter: the question becomes a shortest path in an unweighted graph, which is exactly what breadth-first search answers. We never build the graph explicitly: from a gene, try all 8 × 3 single-letter changes and keep those still in the bank. Removing a gene from the set as soon as it is queued marks it visited.

## Steps

1. If start equals end, return 0. If end is not in the bank, return -1.
2. BFS from the start level by level, counting levels as `steps`.
3. For each gene in the level, generate every one-letter variant; if it is in the unvisited bank, return `steps` when it is the end gene, otherwise remove it from the set and queue it.
4. If the queue empties, return -1.

## Complexity

- **Time:** O(B · L · 4 · L) where B is the bank size and L = 8 (each gene is expanded once; building a variant costs O(L)).
- **Space:** O(B · L).
