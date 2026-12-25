# 2684. Maximum Number of Moves in a Grid

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Matrix · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start in any cell of the first column. A move goes one column to the right, to the same row or a row next to it, and only onto a strictly larger value. Return the largest number of moves you can make.

## Idea

Every move advances exactly one column, so the number of moves equals the index of the last column reached. That turns the question into reachability, column by column: a cell of column `c` is reachable when one of its (up to three) left neighbours in column `c - 1` is reachable and smaller. The first column with no reachable cell ends every path; the answer is the column before it.

## Steps

1. Mark every cell of column 0 as reachable.
2. For `c = 1 .. n-1`, mark cell `(r, c)` reachable if some reachable `(r-1, c-1)`, `(r, c-1)` or `(r+1, c-1)` holds a smaller value.
3. If nothing in column `c` is reachable, return `c - 1`.
4. If the last column is reached, return `n - 1`.

## Complexity

- **Time:** O(m · n), three checks per cell.
- **Space:** O(m) for two columns of flags.
