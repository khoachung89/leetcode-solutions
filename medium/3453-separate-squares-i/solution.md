# 3453. Separate Squares I

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/separate-squares-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Axis-aligned squares are given by their bottom-left corner and side. Find the lowest horizontal line for which the total square area below it equals the total area above it (overlaps count once per square).

## Idea

The area below a line at height `Y` is `sum of l · clamp(Y - y, 0, l)`: a non-decreasing, piecewise linear function of `Y`. Its slope at any height is the total side length of the squares the line cuts. Sweep `Y` upward through the events "square starts" (slope `+l`) and "square ends" (slope `-l`), accumulating area. In the first segment where the area would reach half the total, solve the linear equation inside that segment. Because we stop at the first moment the half is reached, the line is the lowest one. Keeping areas as integers and comparing `2 · area` with the total avoids rounding until the final division. (Binary searching on `Y` also works, with more iterations and floating error.)

## Steps

1. Create events `(y, +l)` and `(y + l, -l)`; total area `T = sum l²`.
2. Sort events by `y`; keep `area`, current `width` and previous height.
3. For each event: `gained = width · (y - prev)`; if `width > 0` and `2(area + gained) >= T`, return `prev + (T - 2·area) / (2·width)`; else add `gained`, apply the event, move on.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
