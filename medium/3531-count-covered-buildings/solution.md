# 3531. Count Covered Buildings

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-covered-buildings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buildings stand on distinct cells of an `n x n` grid. A building is covered when there is another building somewhere to its left and to its right in the same row-line, and somewhere above and below it in the same column-line. Count the covered buildings.

## Idea

"Some building on each side" only needs the extremes: a building at `(x, y)` has a neighbour on both sides along its `x` line exactly when `y` lies strictly between the smallest and largest `y` among buildings with that `x`. The same holds for the other direction with the smallest and largest `x` among buildings with that `y`. Four arrays of extremes, filled in one pass, answer every building in O(1).

## Steps

1. For each `x` store the min and max `y`; for each `y` store the min and max `x`.
2. Count the buildings with `minY[x] < y < maxY[x]` and `minX[y] < x < maxX[y]`.

## Complexity

- **Time:** O(n + m) for `m` buildings.
- **Space:** O(n) for the four arrays.
