# 51. N-Queens

**Difficulty:** Hard · **Tags:** Array, Backtracking, Algorithm X · [Problem on LeetCode](https://leetcode.com/problems/n-queens/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Place `n` chess queens on an `n x n` board so that no two of them can attack each other (same row, column or diagonal). Return every such arrangement, drawn as `n` strings where `Q` marks a queen and `.` an empty cell.

## Idea

Every row holds exactly one queen, so we can fill the board one row at a time and only choose a column for each row. A column is allowed when no earlier queen uses the same column, the same diagonal or the same anti-diagonal. All cells on one diagonal share the value `row - col`, and all cells on one anti-diagonal share `row + col`, so three lookup tables answer "is this cell attacked?" in O(1).

When a row has no allowed column, we undo the last choice and try the next column there (backtracking). Reaching row `n` means all queens are placed, so we record the board.

## Steps

1. Keep `cols[r]` (the column chosen for row `r`) and three boolean tables: used columns, used diagonals (`row - col`, shifted by `n - 1` to be a valid index) and used anti-diagonals (`row + col`).
2. `place(row)`:
   - If `row == n`, turn `cols` into strings and add the board to the result.
   - Otherwise, for each column `c` that is free in all three tables: record it, mark the tables, call `place(row + 1)`, then clear the marks.
3. Call `place(0)` and return the collected boards.

## Complexity

- **Time:** O(n!) in the worst case: row `r` has at most `n - r` free columns, and pruning by diagonals cuts this much further in practice. Building each board costs O(n²).
- **Space:** O(n) for the tables and the recursion, plus the output.
