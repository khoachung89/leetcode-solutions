# 3380. Maximum Area Rectangle With Point Constraints I

**Difficulty:** Medium · **Tags:** Array, Math, Binary Indexed Tree, Segment Tree, Geometry, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among at most ten points, find the largest axis-parallel rectangle whose four corners are given points and that has no other point inside it or on its edges; return `-1` if none exists.

## Idea

With so few points, brute force is ideal. A rectangle is fixed by its lower-left and upper-right corners, so try every pair of points as that diagonal, check that the two other corners exist, and count how many points lie in the closed box. It is valid exactly when that count is 4 (the corners themselves).

## Steps

1. Put the points in a set.
2. For every pair `(x1, y1)`, `(x2, y2)` with `x1 < x2` and `y1 < y2`, require `(x1, y2)` and `(x2, y1)` in the set.
3. Count points with `x1 <= x <= x2` and `y1 <= y <= y2`; if the count is 4, update the best area.
4. Return the best area, or `-1`.

## Complexity

- **Time:** O(n^3), at most 1000 checks here.
- **Space:** O(n).
