# 2536. Increment Submatrices by One

**Difficulty:** Medium · **Tags:** Array, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/increment-submatrices-by-one/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start from an `n x n` grid of zeros. Each query names a rectangle by its top-left and bottom-right corners, and every cell inside it goes up by one. Return the grid after all queries.

## Idea

Adding to every cell of each rectangle costs O(n²) per query. A **2D difference array** records a rectangle update with four O(1) marks: `+1` at the top-left corner, `-1` just right of the top-right corner, `-1` just below the bottom-left corner and `+1` diagonally past the bottom-right corner. A 2D prefix sum over the marks then rebuilds the real values: the `+1` spreads right and down, the two `-1` marks cancel it outside the rectangle, and the last `+1` restores the doubly cancelled corner region.

## Steps

1. Make an `(n + 1) x (n + 1)` difference grid so that the marks past the edge have room.
2. For each query `(r1, c1, r2, c2)`, apply the four marks.
3. Build the answer with `mat[i][j] = diff[i][j] + mat[i-1][j] + mat[i][j-1] - mat[i-1][j-1]` (terms outside the grid count as 0).

## Complexity

- **Time:** O(n² + q).
- **Space:** O(n²).
