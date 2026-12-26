# 478. Generate Random Point in a Circle

**Difficulty:** Medium · **Tags:** Math, Geometry, Rejection Sampling, Randomized · [Problem on LeetCode](https://leetcode.com/problems/generate-random-point-in-a-circle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a circle (its radius and the coordinates of its center), build an object whose `randPoint()` returns a point chosen uniformly at random inside the circle: every region of equal area must be equally likely. Points on the boundary count as inside.

## Idea

Two classic approaches:

- **Rejection sampling:** pick a uniform point in the bounding square and retry while it falls outside the circle. It is uniform (a uniform point of the square, conditioned on being in the disc, is uniform in the disc) and accepts with probability π/4 ≈ 0.785.
- **Polar coordinates**, used here, which needs no loop. The angle is uniform in `[0, 2π)`. The distance from the center is the catch: choosing it uniformly in `[0, r]` piles points up near the center, because a thin ring at distance `d` has area proportional to `d`. The share of the disc within distance `d` is `(d / r)²`, so we need `P(distance <= d) = (d / r)²`. Inverting that (inverse transform sampling): draw `u` uniform in `[0, 1)` and use `d = r * sqrt(u)`.

The point is then `(x + d cos θ, y + d sin θ)`.

The tests check single points with `{"$inCircle": [r, x, y]}` and, over tens of thousands of calls, that every point is inside and that the points fall evenly into 16 equal-area cells (4 rings of equal area times 4 quadrants). The "uniform distance" mistake puts twice the expected share in the inner ring and fails clearly.

## Steps

1. Constructor: store `radius`, `x_center`, `y_center`.
2. `randPoint()`: `d = radius * sqrt(random())`, `θ = random() * 2π`.
3. Return `[x_center + d cos θ, y_center + d sin θ]`.

## Complexity

- **Time:** O(1) per call.
- **Space:** O(1).
