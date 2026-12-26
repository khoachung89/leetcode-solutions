# 4056. Number of Intersecting Interval Pairs I

**Difficulty:** Easy · **Tags:** Array, Binary Search, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Given at most 100 closed intervals, count the pairs that have at least one point in common (touching at an endpoint counts).

## Idea
Two closed intervals `[a, b]` and `[c, d]` overlap exactly when the larger start is not beyond the smaller end: `max(a, c) <= min(b, d)`. With only 100 intervals, testing all of the at most 4,950 pairs is instant.

## Steps
1. For every pair `i < j`, test `max(start_i, start_j) <= min(end_i, end_j)`.
2. Count the pairs that pass.

## Complexity
- **Time:** O(n^2).
- **Space:** O(1).
