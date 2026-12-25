# 883. Projection Area of 3D Shapes

**Difficulty:** Easy · **Tags:** Array, Math, Geometry, Matrix · [Problem on LeetCode](https://leetcode.com/problems/projection-area-of-3d-shapes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An n x n grid holds towers of unit cubes (the value is the height). Return the total area of the shadows the shapes cast on the three axis planes: seen from above, from the front and from the side.

## Idea

Each view is easy on its own. From above, every cell with at least one cube covers one unit square. From one side, each row is seen as a column of squares as tall as its tallest tower; from the other side, the same holds for each column. So the answer is: number of non-zero cells + sum of row maxima + sum of column maxima.

## Steps

1. For each index `i`, scan `j`: count `grid[i][j] > 0`, track the max of row `i` and the max of column `i` (`grid[j][i]`).
2. Add both maxima to the total.
3. Return the total.

## Complexity

- **Time:** O(n^2).
- **Space:** O(1).
