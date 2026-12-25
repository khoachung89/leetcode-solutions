# 1037. Valid Boomerang

**Difficulty:** Easy · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/valid-boomerang/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given three points in the plane, decide whether they are all different and do not lie on one straight line.

## Idea

The cross product of the vectors `p2 - p1` and `p3 - p1` is twice the signed area of the triangle the points form. It is zero exactly when the triangle is flat: the points are collinear or two of them coincide. Comparing two products of integers avoids the division (and the division by zero) that comparing slopes would need.

## Steps

1. Read the three points.
2. Compute `(x2 - x1) * (y3 - y1)` and `(y2 - y1) * (x3 - x1)`.
3. Return `true` if they differ.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
