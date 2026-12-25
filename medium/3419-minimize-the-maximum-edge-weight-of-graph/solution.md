# 3419. Minimize the Maximum Edge Weight of Graph

**Difficulty:** Medium · **Tags:** Binary Search, Depth-First Search, Breadth-First Search, Graph Theory, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may delete edges of a weighted directed graph so that every node can still reach node 0 and no node keeps more than `threshold` outgoing edges. Find the smallest possible value of the heaviest remaining edge, or `-1` if no deletion works.

## Idea

The out-degree limit never matters: if every node can reach node 0 using edges of weight at most `W`, take a BFS tree of those edges rooted at 0 (on the reversed graph). Each node other than 0 keeps exactly one outgoing edge, its tree edge, and `threshold >= 1`. So the question is only: what is the smallest `W` such that all nodes reach 0 using edges of weight `<= W`?

That predicate is monotone in `W`, so binary search over the distinct edge weights, and test each candidate with a BFS from node 0 over reversed edges whose weight is at most the candidate.

## Steps

1. Build the reversed adjacency list (`b -> a` for every edge `a -> b`).
2. Sort the distinct weights.
3. Binary search: for weight `W`, BFS from 0 over reversed edges with weight `<= W`; if every node is visited, `W` works, try smaller; otherwise try larger.
4. Return the smallest working weight, or `-1` if even the largest fails.

## Complexity

- **Time:** O((n + E) log E).
- **Space:** O(n + E).
