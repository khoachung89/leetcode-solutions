# 1791. Find Center of Star Graph

**Difficulty:** Easy · **Tags:** Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/find-center-of-star-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An undirected graph is a star: one center node is joined to every other node and there are no other edges. Given its edge list, return the center.

## Idea

Every edge touches the center, and no other node is on two edges. So the center is simply the node that the first two edges have in common. No degree counting is needed.

## Steps

1. Take the endpoints `a`, `b` of the first edge.
2. If `a` is an endpoint of the second edge, return `a`; otherwise return `b`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
