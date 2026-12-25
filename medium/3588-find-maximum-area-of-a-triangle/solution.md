# 3588. Find Maximum Area of a Triangle

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Greedy, Geometry, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-maximum-area-of-a-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose three of the given grid points to form a triangle with at least one side parallel to an axis. Return twice the largest possible area, or `-1` if no such triangle has positive area.

## Idea

Say the axis-parallel side is horizontal, on the line `y = c`. Twice the area is `base * height`, and the two factors are independent:

- the longest base on that line runs from the smallest to the largest `x` among the points with `y = c`;
- the largest height is the distance from `c` to the lowest or the highest `y` of all points.

So one pass that records, for every `y`, its min and max `x`, plus the global min and max `y`, gives the best horizontal-side triangle for every line. Do the same with the roles of `x` and `y` swapped for vertical sides. A product of 0 is a degenerate triangle, so a best value of 0 means `-1`.

## Steps

1. For each line value, record the min and max of the other coordinate; record the global min and max of the line coordinate.
2. For each line: `(max - min) * max(c - globalMin, globalMax - c)`.
3. Repeat with the axes swapped, take the larger result, and return it or `-1` if it is 0.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the per-line extremes.
