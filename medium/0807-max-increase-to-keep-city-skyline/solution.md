# 807. Max Increase to Keep City Skyline

**Difficulty:** Medium · **Tags:** Array, Greedy, Matrix · [Problem on LeetCode](https://leetcode.com/problems/max-increase-to-keep-city-skyline/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A square grid gives building heights. Raise buildings as much as possible in total, without changing the skyline seen from any of the four sides (the maximum of each row and of each column).

## Idea

The skyline from the sides is the row maxima, and from front/back the column maxima. A building at `(r, c)` can grow up to `min(rowMax[r], colMax[c])` without changing either maximum, and the buildings do not affect each other, so each one can take its own limit.

## Steps

1. Compute every row maximum and column maximum.
2. Sum `min(rowMax[r], colMax[c]) - grid[r][c]` over all cells.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the maxima.
