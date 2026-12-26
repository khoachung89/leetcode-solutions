# 1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance

**Difficulty:** Medium · **Tags:** Dynamic Programming, Graph Theory, Shortest Path, Dijkstra's Algorithm, Bellman–Ford Algorithm, Floyd–Warshall Algorithm · [Problem on LeetCode](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities are joined by weighted two-way roads. For each city count how many other cities lie within a given shortest-path distance, and return the city with the smallest count; on a tie, return the one with the largest number.

## Idea

We need shortest distances between **every** pair of cities, and there are at most 100 cities. Floyd–Warshall does exactly that in O(n³): `dist[i][j]` is improved by letting city `k` be an intermediate stop, for `k = 0, 1, ..., n-1`. After that, counting reachable neighbours is a simple scan. Scanning cities in increasing order and replacing the best on `<=` makes ties go to the larger index.

## Steps

1. Fill `dist` with infinity, 0 on the diagonal, and the edge weights in both directions.
2. For each `k`, each `i`, each `j`: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.
3. For each city `i`, count `j != i` with `dist[i][j] <= threshold`.
4. Keep the city with the smallest count, updating on `count <= best` so the larger index wins ties.

## Complexity

- **Time:** O(n³) for Floyd–Warshall, plus O(n²) for the counts.
- **Space:** O(n²) for the distance table.
