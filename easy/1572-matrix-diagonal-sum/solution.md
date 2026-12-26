# 1572. Matrix Diagonal Sum

**Difficulty:** Easy · **Tags:** Array, Matrix · [Problem on LeetCode](https://leetcode.com/problems/matrix-diagonal-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the entries on both diagonals of a square matrix, counting a cell that lies on both diagonals only once.

## Idea

Row `i` meets the main diagonal at column `i` and the anti-diagonal at column `n - 1 - i`. Those two columns coincide only in the middle row of an odd-sized matrix, so add both per row and subtract the centre once when `n` is odd.

## Steps

1. For each row `i`, add `mat[i][i] + mat[i][n - 1 - i]`.
2. If `n` is odd, subtract `mat[n / 2][n / 2]`.

## Complexity

- **Time:** O(n), one visit per row.
- **Space:** O(1).
