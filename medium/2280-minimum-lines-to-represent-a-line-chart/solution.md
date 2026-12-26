# 2280. Minimum Lines to Represent a Line Chart

**Difficulty:** Medium · **Tags:** Array, Math, Geometry, Sorting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points with distinct x-coordinates (days) are joined left to right into a polyline. Count the fewest straight segments needed to draw it, where consecutive pieces lying on the same line count as one.

## Idea

After sorting by x, every consecutive pair of points gives one piece, and a new segment starts exactly where the slope changes. So the answer is 1 plus the number of slope changes (0 if there is a single point).

The trap is comparing slopes with floating-point division: with coordinates up to `10^9`, two different slopes can round to the same double. Compare `dy1 / dx1` with `dy2 / dx2` as `dy1 * dx2` vs `dy2 * dx1` instead (the `dx` values are positive). The products reach about `10^18`: fine in a 64-bit integer (C#) and in Python, but past `2^53` in JavaScript, so JS/TS use `BigInt` for this comparison.

## Steps

1. Sort the points by x. If fewer than 2, return 0.
2. Start with `lines = 1`.
3. For each consecutive triple, compare `(y1 - y0) * (x2 - x1)` with `(y2 - y1) * (x1 - x0)`; if they differ, add a line.
4. Return `lines`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
