# 2924. Find Champion II

**Difficulty:** Medium · **Tags:** Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-champion-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Teams form a directed acyclic graph where an edge `u -> v` means `u` is stronger than `v`. Return the team that is stronger than (directly or through a chain) every other team and weaker than none, or `-1` if no single team qualifies.

## Idea

A team nobody points to has in-degree 0. In a DAG, every node can be reached from some node of in-degree 0 (walk edges backwards; with no cycles the walk must stop at such a node). So if exactly one node has in-degree 0, it reaches everyone and is the champion. If two or more have in-degree 0, neither beats the other and there is no champion. No graph search is needed, only in-degrees.

## Steps

1. Mark every node that appears as the target of an edge.
2. Collect the unmarked nodes.
3. Return the only one if there is exactly one, else `-1`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n).
