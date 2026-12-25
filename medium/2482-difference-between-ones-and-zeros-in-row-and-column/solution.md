# 2482. Difference Between Ones and Zeros in Row and Column

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For each cell of a binary `m x n` matrix, compute (ones in its row + ones in its column) minus (zeros in its row + zeros in its column), and return the matrix of these values.

## Idea
The value of a cell depends only on two numbers: the ones in its row (`r`) and the ones in its column (`c`). Zeros follow from them: `n - r` and `m - c`. So the cell value is `r + c - (n - r) - (m - c) = 2r + 2c - m - n`. Count ones per row and per column once, then fill the answer.

## Steps
1. One pass over the grid to count `rowOnes[i]` and `colOnes[j]`.
2. Set `diff[i][j] = 2 * rowOnes[i] + 2 * colOnes[j] - m - n`.

## Complexity
- **Time:** O(m * n).
- **Space:** O(m + n) extra besides the output.
