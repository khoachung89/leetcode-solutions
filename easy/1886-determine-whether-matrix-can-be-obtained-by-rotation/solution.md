# 1886. Determine Whether Matrix Can Be Obtained By Rotation

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two square 0/1 matrices of the same size are given. Decide whether turning the first one by a multiple of 90 degrees can make it equal to the second.

## Idea

Only four rotations exist (0, 90, 180, 270 degrees), so check each. No rotated copy is needed: the cell that lands at position `(i, j)` after a clockwise rotation has a simple formula.

| Rotation | Cell of `mat` that ends up at `(i, j)` |
| --- | --- |
| 0 | `mat[i][j]` |
| 90 | `mat[n-1-j][i]` |
| 180 | `mat[n-1-i][n-1-j]` |
| 270 | `mat[j][n-1-i]` |

Walk the grid once, keep one flag per rotation, and clear a flag as soon as a cell disagrees with `target`. The answer is whether any flag survives.

## Steps

1. Set four flags to true.
2. For every cell `(i, j)`, compare `target[i][j]` with the four source cells above and clear the flags that fail.
3. Return true if any flag is still true.

## Complexity

- **Time:** O(n^2).
- **Space:** O(1).
