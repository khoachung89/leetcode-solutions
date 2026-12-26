# 3242. Design Neighbor Sum Service

**Difficulty:** Easy · **Tags:** Array, Hash Table, Design, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/design-neighbor-sum-service/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a small service over an `n x n` grid holding each value from `0` to `n^2 - 1` once. Given a value, return the sum of its up/down/left/right neighbours, or of its four diagonal neighbours.

## Idea

Values are distinct, so a map from value to its cell turns each query into four bounds-checked lookups.

## Steps

1. In the constructor, record the row and column of each value.
2. For a query, look up the cell and add the in-grid cells at the four offsets (straight or diagonal).

## Complexity

- **Time:** O(n^2) to build, O(1) per query.
- **Space:** O(n^2) for the position map.
