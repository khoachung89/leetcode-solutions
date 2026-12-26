# 1615. Maximal Network Rank

**Difficulty:** Medium · **Tags:** Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/maximal-network-rank/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities are joined by two-way roads. The rank of a pair of distinct cities is the number of roads touching at least one of them (a road between the two counts once). Return the largest rank over all pairs.

## Idea

The roads touching `i` or `j` number `degree[i] + degree[j]`, except that a road joining `i` and `j` directly is counted twice, so subtract 1 when they are neighbours. With degrees and an adjacency matrix ready, each pair costs O(1), and the number of cities is small enough to try every pair.

## Steps

1. Count each city's degree and mark `connected[a][b]` for every road.
2. For every pair `i < j`, compute `degree[i] + degree[j] - connected[i][j]`.
3. Return the maximum.

The pair does not need to be connected to each other or even lie in the same component.

## Complexity

- **Time:** O(n² + m), where m is the number of roads.
- **Space:** O(n²) for the adjacency matrix.
