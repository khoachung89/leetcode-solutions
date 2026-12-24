# 1453. Maximum Number of Darts Inside of a Circular Dartboard

**Difficulty:** Hard · **Tags:** Array, Math, Geometry · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given points on a plane and a radius `r`, place a circle of radius `r` anywhere so that it covers as many points as possible (points on the border count). Return that maximum.

## Idea

There are infinitely many centers, so we need a finite set of candidates. Take any optimal circle and slide it until a covered point touches the border, then rotate it around that point until a second covered point touches the border too. It never loses a point, so some optimal circle has two of the points on its border (or covers just one point). A circle of radius `r` through two points at distance `d <= 2r` has exactly two possible centers, on the perpendicular bisector at distance `sqrt(r² - (d/2)²)` from the midpoint. Trying both centers for every pair gives O(n²) candidates; counting each costs O(n).

## Steps

1. Start with `best = 1` (one point always fits).
2. For each pair of points at distance `d` with `0 < d <= 2r`:
   - compute the midpoint and `h = sqrt(r² - (d/2)²)`;
   - the two centers are the midpoint shifted by `h` along the unit vector perpendicular to the pair, both ways.
3. For each center, count the points within distance `r + 1e-7` (the small tolerance absorbs floating-point error for points exactly on the border).
4. Keep the largest count.

## Complexity

- **Time:** O(n³): O(n²) pairs, two centers each, O(n) to count.
- **Space:** O(1) beyond the input.
