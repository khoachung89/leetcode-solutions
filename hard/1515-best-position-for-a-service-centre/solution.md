# 1515. Best Position for a Service Centre

**Difficulty:** Hard · **Tags:** Array, Math, Geometry, Randomized · [Problem on LeetCode](https://leetcode.com/problems/best-position-for-a-service-centre/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given customer locations on a grid (coordinates between 0 and 100), choose any real point that minimises the sum of Euclidean distances to all customers, and return that minimum sum. Answers within `1e-5` of the optimum are accepted.

## Idea

This point is the geometric median, which has no closed form. What saves us is convexity: the distance to one fixed point is a convex function of `(x, y)`, and a sum of convex functions is convex. That gives two facts:

- For a fixed `x`, the total is a convex function of `y` alone, so a ternary search on `y` finds its minimum `g(x)`.
- `g(x) = min over y of f(x, y)` is itself convex in `x` (minimising a jointly convex function over one variable keeps it convex), so a second ternary search on `x` minimises `g`.

Ternary search on a convex function is safe even where it is flat: if the two probes are equal, a minimiser lies between them, and both update rules keep that part. Each round keeps two thirds of the interval, so 100 rounds shrink `[0, 100]` far below `1e-9`, and since the total distance changes by at most `n` per unit of movement the value error is negligible. The optimum lies inside the bounding box of the customers, hence inside `[0, 100]²`.

Other well-known approaches are Weiszfeld's iteration (a weighted average that needs care when it lands on a customer) and a hill-climbing search with a shrinking step; the nested ternary search is slower but simple and has no special cases.

## Steps

1. `total(x, y)` = sum of distances from `(x, y)` to every customer.
2. `bestY(x)`: ternary search `y` in `[0, 100]` for 100 rounds, comparing `total(x, m1)` and `total(x, m2)`; return `total` at the middle of the final interval.
3. Ternary search `x` in `[0, 100]` for 100 rounds, comparing `bestY(m1)` and `bestY(m2)`.
4. Return `bestY` at the middle of the final interval.

## Complexity

- **Time:** O(I² · n) with `I = 100` rounds per search, about 2 million distance evaluations for `n = 50`.
- **Space:** O(1) beyond the input.
