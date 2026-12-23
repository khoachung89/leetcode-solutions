# 37. Sudoku Solver

**Difficulty:** Hard · **Tags:** Array, Hash Table, Backtracking, Matrix, Algorithm X, Dancing Links · [Problem on LeetCode](https://leetcode.com/problems/sudoku-solver/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Fill in every empty cell (`.`) of a 9×9 Sudoku grid, changing the grid in place, so that each row, column and 3×3 box holds the digits 1–9 exactly once. The puzzle is guaranteed to have exactly one solution.

## Idea

Classic **backtracking**: put a legal digit in an empty cell, continue with the next cell, and if we ever get stuck, undo the last choice and try another digit.

Two improvements make it fast:

1. **Bitmasks for legality.** Keep one 9-bit mask per row, column and box (bit `d` = digit `d` is used). The digits still allowed in cell `(r, c)` are then one expression: `ALL & ~(rows[r] | cols[c] | boxes[b])`. Placing or removing a digit is a single OR / XOR on three masks.
2. **Most constrained cell first.** Instead of filling cells left to right, always pick the empty cell with the fewest allowed digits. Cells with one option get filled with no guessing, and a cell with zero options reveals a dead end immediately, which prunes the search tree enormously. (This is the "minimum remaining values" heuristic; Knuth's Algorithm X with Dancing Links is a more elaborate version of the same idea.)

## Steps

1. Scan the board: record the empty cells, and set the bits for every given digit in its row, column and box mask (`box = (r // 3) * 3 + c // 3`).
2. `fill(k)` fills the empty cells from position `k` onward:
   - If `k` equals the number of empty cells, everything is filled: return `true`.
   - Among the remaining empty cells, find the one with the fewest candidates and swap it to position `k`. If it has none, return `false`.
   - For each candidate digit (take the lowest set bit with `mask & -mask`): set the three mask bits, write the digit, and call `fill(k + 1)`. If that succeeds, return `true`; otherwise clear the bits and try the next digit.
   - If no digit works, reset the cell to `.` and return `false`.
3. Call `fill(0)`. The board is solved in place.

## Complexity

- **Time:** exponential in the worst case (it is a search), but bounded for a fixed 9×9 board; with the bitmask checks and the fewest-candidates rule, typical puzzles, even ones designed to be hard, need only a few hundred to a few thousand steps.
- **Space:** O(81) = O(1) for the masks, the list of empty cells and the recursion depth.
