# 757. Set Intersection Size At Least Two

**Difficulty:** Hard · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/set-intersection-size-at-least-two/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose the smallest set of integers such that every given closed interval contains at least two of them.

## Idea

Process intervals by their right end. The interval that ends first is the most demanding: whatever points it needs should be placed as far right as possible, because points further right can also serve later intervals (which end later). So sort by right end ascending, and for equal right ends put the one with the larger start first (it is the narrower one, so it is harder to satisfy). Since points are always added at the current right end, every chosen point is at most the current end, and we only need to remember the two largest chosen points `a < b`. For an interval `[s, e]`: if `s > b` none of the chosen points is inside, add `e - 1` and `e`; if `a < s <= b` only `b` is inside, add `e`; otherwise both are inside already.

## Steps

1. Sort by `(end ascending, start descending)`.
2. Keep `a = b = -1` (no points yet) and a counter.
3. If `s > b`: count += 2, set `a, b = e - 1, e`.
4. Else if `s > a`: count += 1, set `a, b = b, e`.
5. Return the counter.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
