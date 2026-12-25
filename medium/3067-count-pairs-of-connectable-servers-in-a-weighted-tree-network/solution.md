# 3067. Count Pairs of Connectable Servers in a Weighted Tree Network

**Difficulty:** Medium · **Tags:** Array, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a weighted tree, for every node `c` count the pairs of other nodes `a`, `b` lying in different branches of `c` whose distances from `c` are both divisible by `signalSpeed`.

## Idea

Fix the center `c`. Each neighbor of `c` roots a separate branch, and a valid pair takes one good node from two different branches. So count the good nodes in each branch with a DFS, and combine the counts: processing branches one by one, the new branch's count times the total of the earlier branches gives the pairs it forms. Doing this for every center costs O(n) each, O(n²) in total, which fits the limits.

## Steps

1. Build the adjacency list.
2. For each center `c`, run a DFS into each neighbor's branch, carrying the distance from `c`, and count nodes whose distance is divisible by `signalSpeed`.
3. Accumulate `seen * count` per branch, then add `count` to `seen`.
4. Return the per-node totals.

## Complexity

- **Time:** O(n²)
- **Space:** O(n)
