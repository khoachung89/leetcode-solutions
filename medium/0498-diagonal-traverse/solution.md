# 498. Diagonal Traverse

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/diagonal-traverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Read all cells of an `m x n` matrix along its anti-diagonals in a zigzag: the first diagonal going up-right, the next going down-left, and so on, and return them as one list.

## Idea

All cells on one anti-diagonal share `r + c = d`, for `d` from 0 to `m + n - 2`. Even `d` is read upward (row decreasing), odd `d` downward (row increasing). For each `d` we only need the valid range of rows: the row starts at `min(d, m - 1)` going up and stops when the column `d - r` leaves the matrix; going down we do the same with columns. This avoids the fiddly "bounce off the border" rules of a step-by-step walk.

## Steps

1. For `d = 0 .. m + n - 2`:
   1. If `d` is even: `r` from `min(d, m - 1)` down while `r >= 0` and `d - r < n`; output `mat[r][d - r]`.
   2. If `d` is odd: `c` from `min(d, n - 1)` down while `c >= 0` and `d - c < m`; output `mat[d - c][c]`.
2. Return the list.

## Complexity

- **Time:** O(m · n), each cell visited once.
- **Space:** O(1) besides the output.
