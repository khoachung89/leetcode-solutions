# 1914. Cyclically Rotating a Grid

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/cyclically-rotating-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A grid with even dimensions is made of nested rectangular rings. Rotate every ring counter-clockwise by `k` single steps and return the grid.

## Idea
Each ring is independent and behaves like a circular list. Read the ring's cells in a fixed walking order into a flat list; a rotation by `k` is then just a cyclic shift of that list by `k mod length`, which avoids simulating up to 10^9 steps.

## Steps
1. For each layer `0 .. min(m, n)/2 - 1`, collect the ring's coordinates in counter-clockwise order starting at its top-left corner: down the left side, right along the bottom, up the right side, left along the top.
2. Copy the values in that order into `values`, and let `shift = k mod size`.
3. Moving counter-clockwise by one step puts the value at position `i - 1` of the walk into position `i`, so write `values[(i - shift) mod size]` into cell `i`.
4. Return the grid.

## Complexity
- **Time:** O(m · n), each cell is read and written once.
- **Space:** O(m + n) for one ring's buffer.
