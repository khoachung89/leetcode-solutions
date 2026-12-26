# 1275. Find Winner on a Tic Tac Toe Game

**Difficulty:** Easy · **Tags:** Array, Hash Table, Matrix, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players, A then B, alternate placing marks on a 3 × 3 board; the list of moves played so far is given and is valid. Report `"A"` or `"B"` if that player has three in a row, `"Draw"` if the board is full with no winner, and `"Pending"` otherwise.

## Idea

There are only 8 lines: 3 rows, 3 columns, 2 diagonals. Give each line a counter; a move by A adds `+1` to every line through its cell, a move by B adds `-1`. A line can only reach `+3` if A owns all three cells (any B mark would pull it down and could never be undone), and likewise `-3` for B. So after each move we check just the lines through that cell. Once a game is won no more moves are played, so the first line to hit ±3 decides it.

If nobody wins, nine moves mean a draw and fewer mean the game goes on.

## Steps

1. Counters `rows[3]`, `cols[3]`, `diag`, `anti` start at 0.
2. For move `k` at `(r, c)`, let `d = +1` for even `k` (A) and `-1` for odd `k` (B). Add `d` to `rows[r]`, `cols[c]`, to `diag` when `r == c`, to `anti` when `r + c == 2`.
3. If any of those counters has absolute value 3, return the mover.
4. After all moves, return `"Draw"` for 9 moves, else `"Pending"`.

## Complexity

- **Time:** O(m) for m moves (at most 9).
- **Space:** O(1).
