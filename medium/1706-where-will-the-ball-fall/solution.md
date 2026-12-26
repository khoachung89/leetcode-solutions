# 1706. Where Will the Ball Fall

**Difficulty:** Medium · **Tags:** Array, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/where-will-the-ball-fall/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A box is a grid of diagonal boards: `1` slants from top-left to bottom-right (pushes a ball right), `-1` slants the other way (pushes it left). A ball is dropped into the top of every column. For each, return the column where it leaves the bottom, or `-1` if it gets stuck.

## Idea

In each row a ball in column `c` is pushed one column sideways, to `c + grid[r][c]`. It gets stuck in exactly two situations:

- the push leads outside the box (a wall);
- the neighbour cell slants the opposite way, so the two boards form a `V` that traps the ball.

Both are covered by one test: the move is valid only if `nc = c + d` is inside the grid and `grid[r][nc] == d`. Otherwise the ball stops. Simulating each ball row by row is cheap enough: `n` balls times `m` rows.

## Steps

1. For each starting column, set `c` to that column.
2. For each row, read `d = grid[r][c]` and `nc = c + d`.
3. If `nc` is outside the grid or `grid[r][nc] != d`, the ball is stuck: record `-1`.
4. Otherwise set `c = nc` and continue; after the last row record `c`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for the answer.
