# 3102. Minimize Manhattan Distances

**Difficulty:** Hard · **Tags:** Array, Math, Geometry, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimize-manhattan-distances/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove exactly one point from a set of points so that the largest Manhattan distance between two remaining points is as small as possible. Return that smallest possible largest distance.

## Idea

Rotate coordinates: with `s = x + y` and `d = x - y`, the Manhattan distance between two points equals `max(|s1 - s2|, |d1 - d2|)`. So the largest distance in a set is `max(maxS - minS, maxD - minD)`, computable in one pass.

Removing a point that holds none of the four extremes (largest `s`, smallest `s`, largest `d`, smallest `d`) leaves all four in place, so the answer would not change. Therefore only those (at most four) points are worth trying. For each candidate, recompute the four extremes over the other points.

## Steps

1. Compute `s` and `d` for every point.
2. Find the indices of max `s`, min `s`, max `d`, min `d`.
3. For each distinct candidate index, compute `max(maxS - minS, maxD - minD)` over all other points.
4. Return the smallest result.

## Complexity

- **Time:** O(n), at most five linear passes.
- **Space:** O(n) for the rotated coordinates.
