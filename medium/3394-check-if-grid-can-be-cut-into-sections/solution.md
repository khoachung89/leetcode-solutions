# 3394. Check if Grid can be Cut into Sections

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Non-overlapping rectangles lie on an `n x n` grid. Decide whether two parallel straight cuts (both horizontal or both vertical) can split the grid into three strips such that every strip holds at least one rectangle and no rectangle is crossed by a cut.

## Idea

The axes are independent, so look at one axis at a time: each rectangle becomes an interval `[start, end]` on it. A cut at coordinate `c` is legal when no interval has `start < c < end`. Sort the intervals by start and sweep, keeping `reach`, the furthest end seen so far. Whenever the next interval starts at or after `reach`, a cut fits right there and it separates non-empty groups on both sides. Two such gaps on one axis give three non-empty strips, which is exactly what we need. The grid size `n` itself plays no role.

## Steps

1. For the x-axis, intervals `[x1, x2]`; for the y-axis, `[y1, y2]`.
2. Sort, sweep with `reach`, count positions where `start >= reach`.
3. Return true if either axis has at least two such gaps.

## Complexity

- **Time:** O(r log r) for `r` rectangles.
- **Space:** O(r).
