# 1627. Graph Connectivity With Threshold

**Difficulty:** Hard · **Tags:** Array, Math, Union-Find, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/graph-connectivity-with-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities are numbered `1..n`. Two cities are joined by a road when they share some common divisor greater than `threshold`. For each query pair, report whether the two cities are connected, directly or through other cities.

## Idea

Checking every pair of cities is O(n²) gcd computations, too slow for n = 10^4. Turn it around: instead of asking which pairs share a big divisor, go over each candidate divisor `z > threshold` and look at the cities it divides: `z, 2z, 3z, ...`. All of them are pairwise joined (they share `z`), so they all belong to one component; and `z` itself is one of them. Joining `z` with each of its multiples in a union-find captures every road's effect on connectivity without listing the roads.

The work is `n/z` unions for each `z`, and the sum over `z` is a harmonic series: O(n log n) unions in total.

## Steps

1. Make a union-find over `0..n`.
2. For every `z` from `threshold + 1` to `n`, union `z` with `2z, 3z, ...` up to `n`.
3. Answer each query by comparing the roots of its two cities.

## Complexity

- **Time:** O(n log n · α(n) + q · α(n)).
- **Space:** O(n) for the parent array (plus O(q) for the answers).
