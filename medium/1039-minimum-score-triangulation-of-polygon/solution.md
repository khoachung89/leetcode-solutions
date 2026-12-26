# 1039. Minimum Score Triangulation of Polygon

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Triangulation, Polygons · [Problem on LeetCode](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A convex polygon has a number on each vertex, listed in clockwise order. Cut it into triangles; a triangle costs the product of its three vertex numbers. Return the smallest possible total cost.

## Idea

In any triangulation the edge between vertices `i` and `j` belongs to exactly one triangle, whose third vertex `k` lies strictly between them. Choosing `k` splits the polygon `i..j` into the triangle `(i, k, j)` and two smaller polygons `i..k` and `k..j` that are solved independently. That is a classic interval DP.

## Steps

1. `dp[i][j]` is the minimum cost for the sub-polygon made of vertices `i..j`; it is 0 when `j - i < 2` (just an edge).
2. Fill by increasing `j - i`. For each `(i, j)` try every `k` in `i+1..j-1`:
   `dp[i][j] = min(dp[i][k] + dp[k][j] + v[i] * v[k] * v[j])`.
3. Return `dp[0][n-1]`.

## Complexity

- **Time:** O(n^3), O(n^2) intervals with O(n) choices of `k` each.
- **Space:** O(n^2) for the table.
