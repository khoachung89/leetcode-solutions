# 3933. Largest Local Values in a Matrix II

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each non-zero cell with value `x` looks at the cells within `x` rows and `x` columns of it, except the four extreme corners of that square. Count the non-zero cells for which none of those cells holds a larger value.

## Idea
Checking each square cell by cell can cost about `400^2` per cell, far too slow. Two observations make it fast:
- the square minus its four corners is the union of two rectangles: full height with the columns trimmed by one on each side, and full width with the rows trimmed by one (clipped to the matrix);
- "no larger value in a rectangle" is "the number of cells greater than `x` in the rectangle is zero", a 2D prefix-sum query.

The prefix sums depend on `x`, but values are at most 200, so group the cells by value and build one prefix table of "cell > x" for each distinct value present. Each table costs O(nm), and each cell then needs two O(1) queries.

## Steps
1. Group non-zero cells by value.
2. For each value `x`: build `pre` with `pre[r+1][c+1]` = number of cells greater than `x` in the top-left block.
3. For each cell of value `x`, query rectangles `[r-x, r+x] x [c-x+1, c+x-1]` and `[r-x+1, r+x-1] x [c-x, c+x]`; if both counts are zero, count the cell.

## Complexity
- **Time:** O(D · n · m), with `D <= 200` distinct values.
- **Space:** O(n · m).
