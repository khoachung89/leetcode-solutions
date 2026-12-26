# 851. Loud and Rich

**Difficulty:** Medium · **Tags:** Array, Depth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/loud-and-rich/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

People `0 .. n-1` each have a distinct quietness value, and we get a consistent list of facts "person `a` has more money than person `b`". For every person `x`, return the quietest person among those certainly at least as rich as `x` (including `x`).

## Idea

The facts form a directed acyclic graph with an edge from richer to poorer. "Certainly at least as rich as `x`" means `x` itself or anyone with a path to `x`. So the answer for `x` is the best (quietest) of `x` and the answers of its direct richer neighbours, because their answers already cover everyone above them. That is a DP over a DAG: compute it in topological order, richest first, pushing each person's best candidate down the edges. Kahn's algorithm gives that order without recursion. (A memoized DFS over "who is richer than me" works equally well.)

## Steps

1. Build edges `a -> b` for each fact and count indegrees.
2. Start with `answer[x] = x` and a queue of everyone with indegree 0.
3. Pop `a`; for each `b` below it, if `quiet[answer[a]] < quiet[answer[b]]`, set `answer[b] = answer[a]`. Decrease `b`'s indegree and enqueue it at 0.
4. Return `answer`.

## Complexity

- **Time:** O(n + m), where m is the number of facts.
- **Space:** O(n + m) for the graph.
