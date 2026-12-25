# 2976. Minimum Cost to Convert String I

**Difficulty:** Medium · **Tags:** Array, String, Graph Theory, Shortest Path · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-convert-string-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn `source` into `target` letter by letter. Each rule lets you change one letter into another for a cost, and rules can be chained. Report the cheapest total, or -1 if some position cannot be converted.

## Idea

Letters are nodes of a directed graph with 26 vertices and the rules are weighted edges (keep only the cheapest edge between two letters). Converting `a` into `b` costs the shortest path from `a` to `b`. With only 26 nodes, Floyd-Warshall computes all pairs in 26³ steps, after which each position is a table lookup.

## Steps

1. Initialise a 26 x 26 distance table: 0 on the diagonal, infinity elsewhere.
2. For each rule, lower `dist[u][v]` to its cost if cheaper.
3. Run Floyd-Warshall: for every middle letter `k`, relax `dist[i][j]` through `k`.
4. Sum `dist[source[i]][target[i]]` over all positions; if any is infinite return -1.

The answer can exceed 32 bits (up to 10^5 positions times large path costs), so C# returns `long`.

## Complexity

- **Time:** O(26³ + m + n), where m is the number of rules and n the string length.
- **Space:** O(26²).
