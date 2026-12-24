# 2242. Maximum Score of a Node Sequence

**Difficulty:** Hard · **Tags:** Array, Graph Theory, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-of-a-node-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an undirected graph whose nodes carry scores, find a path of exactly four distinct nodes (each consecutive pair joined by an edge) with the largest total score. Return -1 if no such path exists.

## Idea

A 4-node path `x - a - b - y` has a middle edge `(a, b)`. Enumerating that edge leaves only `x` (a neighbour of `a`) and `y` (a neighbour of `b`) to choose. Trying every neighbour pair is too slow on high-degree nodes, but we never need many candidates: `x` must avoid only `b` and `y`, and `y` must avoid only `a` and `x`. Among the three highest-scoring neighbours of `a`, at most two are excluded (`b` and the chosen `y`), so if any valid `x` exists, one of those three is at least as good. The same holds for `y`. Therefore keeping the top 3 neighbours of every node is enough, and each edge needs at most 3 x 3 checks.

## Steps

1. Build adjacency lists and keep, for each node, its 3 neighbours with the highest scores.
2. For each edge `(a, b)`, for each `x` in `top[a]` with `x != b`, for each `y` in `top[b]` with `y != a` and `y != x`, update the best with `scores[x] + scores[a] + scores[b] + scores[y]`.
3. Return the best, or -1 if nothing was found.

## Complexity

- **Time:** O(E log E) to sort neighbour lists (or O(E) with a partial selection), plus O(E) for the 9 checks per edge.
- **Space:** O(V + E) for the adjacency lists.
