# 782. Transform to Chessboard

**Difficulty:** Hard · **Tags:** Array, Math, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/transform-to-chessboard/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An `n x n` grid of 0s and 1s may be changed by swapping any two rows or any two columns. Return the fewest swaps that turn it into a chessboard (no two side-by-side cells equal), or -1 if impossible.

## Idea

Swaps only permute rows and columns, so they keep two facts intact. First, a chessboard has only two kinds of rows, each the complement of the other, so the input must too: every cell must equal `board[0][0] ^ board[i][0] ^ board[0][j]`. Second, the counts of ones in a row and in a column are preserved, and in a chessboard they are `n/2` (or, for odd `n`, `(n-1)/2` or `(n+1)/2`). If both checks pass, rows and columns can be fixed independently: the first row decides the column order, the first column decides the row order. To make the first row alternate, count the positions where it differs from `1010...`; each swap fixes two of them. For even `n` either pattern (`1010...` or `0101...`) is allowed, so take the smaller mismatch; for odd `n` only one pattern has the right number of ones, and it is the one whose mismatch count is even.

## Steps

1. Return -1 if some `board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]` is 1.
2. Count the ones in row 0 and column 0; return -1 unless each is `n // 2` or `(n + 1) // 2`.
3. Count `colMiss` (positions `j` with `board[0][j] == j % 2`) and `rowMiss` (same for column 0).
4. For odd `n`, replace an odd count `x` by `n - x`; for even `n`, take `min(x, n - x)`.
5. Return `(colMiss + rowMiss) / 2`.

## Complexity

- **Time:** O(n²) for the consistency check.
- **Space:** O(1).
