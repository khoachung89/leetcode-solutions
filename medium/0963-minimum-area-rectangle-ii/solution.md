# 963. Minimum Area Rectangle II

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/minimum-area-rectangle-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points in the plane, return the smallest area of a rectangle whose four corners are all among the points, with sides in any direction (not only parallel to the axes). Return 0 if no rectangle exists.

## Idea

A quadrilateral is a rectangle exactly when its two diagonals cross at their common midpoint and have equal length. So instead of looking for four points, look at pairs of points as possible diagonals and group them by `(midpoint, length)`. Any two pairs in the same group are the diagonals of a rectangle. To avoid fractions, store the sum of the coordinates instead of the midpoint and the squared length instead of the length.

For two diagonals `p-q` and `r-s` in one group, the corners in order are `p, r, q, s`, and the area is `|pr| · |ps|`.

## Steps

1. For every pair `(i, j)` of points, put it in the group keyed by `(xi + xj, yi + yj, squared distance)`.
2. For every group, for every two pairs `(p, q)` and `(r, s)` in it, compute `|pr| · |ps|` and keep the minimum.
3. Return the minimum, or 0 if no group held two pairs.

## Complexity

- **Time:** O(n²) to build the groups, plus the pairs inside each group; in the worst case (many points on one circle) this is O(n⁴), but for real inputs the groups are small. With n ≤ 50 it is fast either way.
- **Space:** O(n²) for the groups.
