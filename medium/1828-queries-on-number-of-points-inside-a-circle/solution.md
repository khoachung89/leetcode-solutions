# 1828. Queries on Number of Points Inside a Circle

**Difficulty:** Medium · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a set of points and a list of circles (center and radius), report for each circle how many of the points lie inside it or on its border.

## Idea

A point `(x, y)` is inside the circle centered at `(cx, cy)` with radius `r` exactly when its distance to the center is at most `r`. Squaring both sides gives `(x - cx)^2 + (y - cy)^2 <= r^2`, which stays in integers: no square root and no floating-point error. With at most a few hundred points and queries, testing every point against every circle is fast enough.

## Steps

1. For each query `(cx, cy, r)`, compute `r2 = r * r`.
2. Count the points whose squared distance `dx*dx + dy*dy` to the center is at most `r2`.
3. Append that count to the answer.

## Complexity

- **Time:** O(n * q) for n points and q queries.
- **Space:** O(1) besides the output.
