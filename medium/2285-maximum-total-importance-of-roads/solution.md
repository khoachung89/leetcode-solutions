# 2285. Maximum Total Importance of Roads

**Difficulty:** Medium · **Tags:** Greedy, Graph Theory, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-importance-of-roads/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Assign the values `1..n` to the `n` cities, each value used once. A road is worth the sum of the values of its two ends. Choose the assignment that maximizes the total worth of all roads and return that total.

## Idea

Rewrite the total per city instead of per road: a city's value is counted once for every road touching it, so the total is `sum(value[c] * degree[c])`. Maximizing a sum of products of two sequences pairs the largest with the largest (rearrangement inequality). So sort the degrees ascending and give the k-th smallest degree the value `k`. The total can exceed 32 bits (about `5 * 10^9`), so C# uses `long`.

## Steps

1. Count the degree of every city.
2. Sort the degrees ascending.
3. Return `sum(deg[k] * (k + 1))`.

## Complexity

- **Time:** O(n log n + m) for counting and sorting.
- **Space:** O(n) for the degrees.
