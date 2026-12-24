# 2713. Maximum Strictly Increasing Cells in a Matrix

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming, Memoization, Sorting, Matrix, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
From any starting cell you may jump to any cell in the same row or column whose value is strictly larger. Return the largest number of cells a single path can visit.

## Idea
A path visits values in increasing order, so process cells from small to large values. The longest path ending at a cell is one more than the best path ending anywhere in its row or its column at a smaller value. So keep only two arrays: `rowBest[r]` and `colBest[c]`, the longest path seen so far that ends in that row or column. Values that are equal must not extend each other, so compute the lengths of a whole group of equal values first, and only then write them into the arrays.

## Steps
1. Sort all cells by value (or group them by value and sort the keys).
2. For each group of equal values, compute `len = max(rowBest[r], colBest[c]) + 1` for every cell.
3. Then update `rowBest[r]`, `colBest[c]` and the answer with these lengths.
4. Return the answer.

## Complexity
- **Time:** O(m·n·log(m·n)) for the sort; the rest is linear.
- **Space:** O(m·n).
