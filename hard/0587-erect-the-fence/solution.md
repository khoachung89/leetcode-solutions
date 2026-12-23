# 587. Erect the Fence

**Difficulty:** Hard · **Tags:** Array, Math, Geometry, Convex Hull, Polygons · [Problem on LeetCode](https://leetcode.com/problems/erect-the-fence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points on a grid, return every point that lies on the boundary of the smallest convex fence enclosing them all, including points sitting in the middle of a straight stretch of the fence. Any order is accepted.

## Idea

This is the convex hull, with one twist: collinear boundary points must be kept. Andrew's monotone chain builds the hull from points sorted by `(x, y)`: the lower chain left to right, the upper chain right to left. While adding a point, it pops the last hull point if the last two hull points and the new one make a right turn (negative cross product). Popping only on a **strict** right turn, and keeping zero (collinear) turns, leaves every point on an edge in the hull.

When all points are on one line, both chains contain all of them, so the two chains are merged with a set to drop duplicates.

## Steps

1. Sort the points by x, then y.
2. Lower chain: for each point, pop while `cross(h[-2], h[-1], p) < 0`, then push `p`.
3. Upper chain: the same on the points in reverse order.
4. Return the union of both chains, each point once.

## Complexity

- **Time:** O(n log n) for the sort; each chain is O(n) since every point is pushed and popped at most once.
- **Space:** O(n).
