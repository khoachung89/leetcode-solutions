# 3625. Count Number of Trapezoids II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-trapezoids-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct points, count the distinct trapezoids: convex quadrilaterals with at least one pair of parallel sides whose corners are four of the points.

## Idea

Two parallel segments lying on different lines always bound a convex quadrilateral, and that quadrilateral has those two segments as parallel sides. So counting pairs of parallel, non-collinear segments counts trapezoids, with one catch: a parallelogram has two pairs of parallel sides and is counted twice.

- Parallel pairs: group all `n(n-1)/2` segments by reduced direction; pairs within a direction group, minus pairs that lie on the same line (group also by line).
- Parallelograms: the diagonals of a parallelogram share their midpoint, and any two non-collinear segments sharing a midpoint are the diagonals of one parallelogram. So group segments by midpoint (use the sum of endpoints to stay in integers), count pairs, and subtract pairs that share both the midpoint and the direction (those are collinear).

Answer = parallel pairs minus parallelograms. Counting pairs incrementally (each new segment pairs with every earlier one in its group) keeps it one pass.

## Steps

1. For every pair of points, reduce the direction `(dx, dy)` by its gcd and fix its sign; the line is identified by direction plus `dy*x - dx*y`; the midpoint by `(x1+x2, y1+y2)`.
2. Add the earlier count in the same direction minus the earlier count on the same line to `parallel`.
3. Add the earlier count with the same midpoint minus the earlier count with the same midpoint and direction to `parallelograms`.
4. Return `parallel - parallelograms`.

## Complexity

- **Time:** O(n^2 log C) for the gcds over all segments.
- **Space:** O(n^2) for the hash maps.
