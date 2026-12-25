# 1030. Matrix Cells in Distance Order

**Difficulty:** Easy · **Tags:** Array, Math, Geometry, Sorting, Matrix · [Problem on LeetCode](https://leetcode.com/problems/matrix-cells-in-distance-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every cell `[r, c]` of a `rows x cols` grid, ordered so that cells closer to a given center cell (by Manhattan distance `|r - rCenter| + |c - cCenter|`) come first. Cells at the same distance may appear in any order.

## Idea

Sorting all cells by distance works in O(R·C · log(R·C)), but the keys are tiny integers: no distance exceeds `(rows - 1) + (cols - 1)`. That is the classic setting for bucket (counting) sort: drop each cell into the bucket of its distance, then read the buckets from 0 upwards. Every cell is touched a constant number of times.

Because many orders are valid, the tests judge the output by a property (`cellsByDistance`): each cell exactly once, distances never decreasing.

## Steps

1. Make `rows + cols - 1` empty buckets.
2. For every cell, compute its distance `d` to the center and append the cell to bucket `d`.
3. Concatenate the buckets in increasing `d`.

## Complexity

- **Time:** O(rows · cols), since the number of buckets is smaller than the number of cells plus one.
- **Space:** O(rows · cols) for the output and the buckets.
