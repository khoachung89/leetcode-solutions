# 2857. Count Pairs of Points With Distance k

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/count-pairs-of-points-with-distance-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The "distance" of two points here is `(x1 XOR x2) + (y1 XOR y2)`. Count the index pairs `i < j` whose distance equals `k`; `k` is small (at most 100).

## Idea

Checking every pair is quadratic. But `k` is tiny: if the distance is `k`, then `x1 XOR x2 = a` for some `a` in `0..k` and `y1 XOR y2 = k - a`. XOR is its own inverse, so the partner of `(x, y)` for that split is exactly `(x XOR a, y XOR (k - a))`. For each point we try the `k + 1` splits and look the partner up in a hash map of the points seen so far. Different `a` give different partners, so no pair is counted twice.

## Steps

1. Keep a hash map from point to the number of earlier points equal to it.
2. For each point `(x, y)`, add `count[(x ^ a, y ^ (k - a))]` for every `a` in `0..k`.
3. Then add `(x, y)` to the map.

Counting only earlier points gives each pair once, and handles duplicate points with `k = 0` correctly.

## Complexity

- **Time:** O(n · k).
- **Space:** O(n) for the map.
