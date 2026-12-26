# 2359. Find Closest Node to Given Two Nodes

**Difficulty:** Medium · **Tags:** Depth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a directed graph where every node has at most one outgoing edge, pick a node reachable from both given start nodes so that the longer of the two travel distances is as small as possible. Break ties by the smallest index; return -1 if no node is reachable from both.

## Idea

With at most one outgoing edge per node, "all nodes reachable from `s`" is a single path that either stops at a node without an edge or runs into a cycle. Walking that path once gives the distance from `s` to every reachable node; a visited array stops the walk the first time the path repeats a node, which is also the shortest distance. Do this from both start nodes, then scan the nodes in increasing order and keep the one with the smallest `max(d1, d2)`; scanning in index order with a strict `<` handles the tie rule.

## Steps

1. `d1` = distances along the path from `node1` (-1 for unreachable); same for `d2` from `node2`.
2. For `i` from 0 to n-1: if both distances exist and `max(d1[i], d2[i])` beats the best so far, record `i`.
3. Return the recorded node, or -1.

## Complexity

- **Time:** O(n): each walk visits a node at most once.
- **Space:** O(n) for the two distance arrays.
