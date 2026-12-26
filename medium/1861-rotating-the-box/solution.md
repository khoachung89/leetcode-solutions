# 1861. Rotating the Box

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Matrix · [Problem on LeetCode](https://leetcode.com/problems/rotating-the-box/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A grid seen from the side holds stones `'#'`, fixed obstacles `'*'` and empty cells `'.'`. Turn the grid 90 degrees clockwise and let gravity act: every stone falls until it rests on an obstacle, another stone or the floor. Return the resulting grid.

## Idea

After a clockwise turn, the right end of each original row becomes the bottom of a column. So "falling down" in the rotated grid is "sliding right" within each original row, and rows never interact. Within one row, scan from right to left while remembering `land`, the rightmost cell a stone could still slide to. An obstacle stays where it is and resets `land` to the cell just left of it; a stone moves to `land`, and `land` steps one cell left.

We write straight into the rotated grid: cell `(i, j)` of the original goes to `(j, m - 1 - i)`. The answer grid starts all empty, so cells left by moving stones need no extra work.

## Steps

1. Create an `n x m` result filled with `'.'`.
2. For each row `i`, set `col = m - 1 - i` and `land = n - 1`.
3. Scan `j` from `n - 1` down to 0:
   - obstacle: put `'*'` at `result[j][col]` and set `land = j - 1`;
   - stone: put `'#'` at `result[land][col]` and decrease `land`;
   - empty: nothing.
4. Return the result.

## Complexity

- **Time:** O(m * n), every cell is visited once.
- **Space:** O(m * n) for the output (O(1) besides it).
