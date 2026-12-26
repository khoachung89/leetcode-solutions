# 1266. Minimum Time Visiting All Points

**Difficulty:** Easy · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-visiting-all-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points on a grid must be visited in the given order. Each second you may step one unit horizontally, one unit vertically, or one unit diagonally (both at once). Return the fewest seconds needed for the whole route.

## Idea

The legs are independent, so add up the cost of going from each point to the next. For one leg with horizontal gap `dx` and vertical gap `dy`, a diagonal step shrinks both gaps by one. Use `min(dx, dy)` diagonal steps, then `|dx - dy|` straight steps along the longer axis: `min + (max - min) = max(dx, dy)`. No route can be faster, because every step reduces the larger gap by at most one. This is the Chebyshev distance.

## Steps

1. Start with `total = 0`.
2. For each pair of consecutive points, add `max(|x2 - x1|, |y2 - y1|)`.
3. Return `total`.

## Complexity

- **Time:** O(n) for n points.
- **Space:** O(1).
