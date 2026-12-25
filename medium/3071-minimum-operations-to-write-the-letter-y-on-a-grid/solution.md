# 3071. Minimum Operations to Write the Letter Y on a Grid

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-write-the-letter-y-on-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an odd-sized grid of values 0, 1, 2, make the cells of a letter Y one value and all other cells a different value, changing as few cells as possible.

## Idea

There are only 6 choices of (Y value, background value) with the two different. For a choice, the cost is the number of Y cells not already equal to the Y value plus the number of other cells not equal to the background value. Count the values on and off the Y once, then try all 6 pairs. A cell is on the Y if it lies on one of the two diagonals in the upper half (rows up to the center) or on the center column in the lower half.

## Steps

1. Count each value among the Y cells and among the other cells.
2. For each pair `a != b`, cost = Y cells not equal to `a` + other cells not equal to `b`.
3. Return the minimum cost.

## Complexity

- **Time:** O(n²)
- **Space:** O(1)
