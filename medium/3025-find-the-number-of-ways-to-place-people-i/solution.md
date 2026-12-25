# 3025. Find the Number of Ways to Place People I

**Difficulty:** Medium · **Tags:** Array, Math, Geometry, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Points with distinct coordinates are given. Count the ordered pairs `(A, B)` where `A` is up-and-left of `B` (`A.x <= B.x` and `A.y >= B.y`) and the closed rectangle they span, which may be flat, holds no other point. Here there are at most 50 points.

## Idea

Sort the points by `x` ascending and, for equal `x`, by `y` descending. Then for a fixed `A` (index `i`), every possible partner `B` comes after it in this order, and the points that could spoil the rectangle are exactly the points visited between them.

Scan `j = i + 1, i + 2, ...` and keep `highest`, the largest `y` among the partners already accepted. A point `B` with `B.y <= A.y` is valid exactly when `B.y > highest`: if some earlier point `C` (so `C.x <= B.x`) had `B.y <= C.y <= A.y`, it would sit inside the rectangle, and the highest such `C` is the one to compare with. Points above `A.y` never matter because they are outside every rectangle of `A`. Once a partner at height exactly `A.y` is taken, no later point can fit, so the scan may stop.

## Steps

1. Sort points by `(x, -y)`.
2. For each `i`, set `highest = -infinity` and scan `j > i`.
3. If `y_j <= y_i` and `y_j > highest`, count the pair and set `highest = y_j` (stop if `y_j == y_i`).
4. Return the count.

## Complexity

- **Time:** O(n^2) after the O(n log n) sort.
- **Space:** O(n) for the sorted copy.
