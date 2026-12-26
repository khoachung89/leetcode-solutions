# 1232. Check If It Is a Straight Line

**Difficulty:** Easy · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/check-if-it-is-a-straight-line/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of distinct points in the plane, decide whether one straight line passes through all of them.

## Idea

The first two points fix the line's direction `(dx, dy)`. Another point `(x, y)` lies on that line exactly when the vector from the first point to it is parallel to `(dx, dy)`, i.e. their cross product `dx * (y - y0) - dy * (x - x0)` is zero. Comparing products instead of slopes avoids division, so vertical lines and rounding are no problem.

## Steps

1. Take `(x0, y0)` from the first point and `dx, dy` from the difference to the second point.
2. For every later point, check `dx * (y - y0) == dy * (x - x0)`.
3. Return false on the first mismatch, true if all points pass.

## Complexity

- **Time:** O(n), one check per point.
- **Space:** O(1).
