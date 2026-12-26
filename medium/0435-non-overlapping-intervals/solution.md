# 435. Non-overlapping Intervals

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/non-overlapping-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given intervals, return the fewest intervals to delete so that the rest do not overlap. Intervals that only touch at an endpoint do not count as overlapping.

## Idea

Deleting the fewest is the same as keeping the most, which is the classic activity-selection problem. Sort by end point and keep an interval whenever it starts at or after the end of the last kept one. Choosing the interval that ends earliest is always safe: it leaves the most room for everything after it, so any optimal selection can swap its first interval for ours without losing anything.

## Steps

1. Sort the intervals by end.
2. Walk them with `last_end = -infinity`; if `start >= last_end`, keep it and set `last_end = end`.
3. Return `n - kept`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(1) extra besides the sort.
