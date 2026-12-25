# 3243. Shortest Distance After Road Addition Queries I

**Difficulty:** Medium · **Tags:** Array, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities `0..n-1` start linked by one-way roads `i -> i+1`. Roads are added one at a time; after each, report the length of the shortest route from city 0 to city n-1.

## Idea

With at most 500 cities and 500 queries, a fresh BFS after every added road is cheap: each BFS visits at most `n` nodes and `n + q` edges. All roads have length 1, so BFS gives shortest distances directly.

## Steps

1. Start with the adjacency list `i -> i+1`.
2. For each query, add the road and run a BFS from 0.
3. Record the distance of city n-1.

## Complexity

- **Time:** O(q * (n + q)).
- **Space:** O(n + q).
