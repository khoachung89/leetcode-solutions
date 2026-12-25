# 892. Surface Area of 3D Shapes

**Difficulty:** Easy · **Tags:** Array, Math, Geometry, Matrix · [Problem on LeetCode](https://leetcode.com/problems/surface-area-of-3d-shapes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each cell of a square grid holds a stack (tower) of unit cubes of the given height. Cubes that touch are glued together. Return the total outer surface area of the resulting shape, bottom included.

## Idea

Count each tower as if it stood alone, then remove what gluing hides. A tower of height `v > 0` alone shows `4v` side faces plus a top and a bottom: `4v + 2`. Two neighbouring towers of heights `v` and `w` touch along `min(v, w)` unit squares, and each such square hides one face on each tower, so the pair loses `2 * min(v, w)`. Faces inside one tower (between stacked cubes) are already excluded by the `4v + 2` formula. Looking only at the right and lower neighbour visits every touching pair once.

## Steps

1. For each cell with height `v > 0`, add `4v + 2`.
2. If there is a cell below, subtract `2 * min(v, below)`; if there is a cell to the right, subtract `2 * min(v, right)`.
3. Return the total.

## Complexity

- **Time:** O(n^2) over the grid.
- **Space:** O(1).
