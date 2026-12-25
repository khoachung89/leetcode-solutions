# 36. Valid Sudoku

**Difficulty:** Medium · **Tags:** Array, Hash Table, Matrix · [Problem on LeetCode](https://leetcode.com/problems/valid-sudoku/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a partly filled 9×9 Sudoku grid (empty cells are `.`), decide whether the digits already placed break any rule: no digit may repeat within a row, a column, or one of the nine 3×3 boxes. The grid does not have to be solvable.

## Idea

This is a duplicate check over 27 groups (9 rows, 9 columns, 9 boxes). Keep a "seen" set for each group and visit every filled cell once: if its digit is already in the set of its row, its column or its box, the grid is invalid.

The only trick is naming the box of cell `(r, c)`: `box = (r // 3) * 3 + c // 3`, which numbers the boxes 0–8 left to right, top to bottom.

Since digits are 1–9, each set can be a 10-bit integer: bit `d` is on when digit `d` has been seen. This is the same as a hash set, just smaller and faster.

## Steps

1. Create `rows[9]`, `cols[9]`, `boxes[9]`, all zero.
2. For every cell `(r, c)` holding a digit `d`:
   - `bit = 1 << d`, `b = (r // 3) * 3 + c // 3`.
   - If `bit` is already set in `rows[r]`, `cols[c]` or `boxes[b]`, return `false`.
   - Otherwise set it in all three.
3. Return `true`.

## Complexity

- **Time:** O(81) = O(1) for a fixed 9×9 board (O(n²) for an n×n generalisation).
- **Space:** O(1), 27 small integers.
