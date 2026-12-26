# 1138. Alphabet Board Path

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/alphabet-board-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The letters `a` to `z` are laid out row by row, five per row, so the last row holds only `z`. A cursor starts on `a` and can move up, down, left or right, or press `!` to type the letter under it. Produce a move string of the smallest possible length that types a given word without ever leaving the board. Any shortest string is accepted.

## Idea

Letter `ch` sits at row `(ch - 'a') / 5` and column `(ch - 'a') % 5`. Between two letters, the fewest moves is their Manhattan distance, so the whole answer is just one straight-line hop per letter plus a `!`.

The only catch is the lonely `z` at row 5, column 0. Every other cell of row 5 is missing, so a path must not pass through row 5 at a column greater than 0:

- going **to** `z` from, say, `e`: going down first would land on row 5, column 4, which does not exist. Move left first, then down.
- leaving `z` for, say, `e`: moving right first would also step off the board. Move up first, then right.

One fixed order covers both cases: do the **up** and **left** moves before the **down** and **right** moves. Up and left only shrink coordinates, so they never leave the board; and by the time we go down into row 5 we are already at column 0.

## Steps

1. Start at `(r, c) = (0, 0)`.
2. For each letter, compute its `(nr, nc)`.
3. Append `U` repeated `r - nr` times if `nr < r`, then `L` repeated `c - nc` times if `nc < c`.
4. Append `D` repeated `nr - r` times if `nr > r`, then `R` repeated `nc - c` times if `nc > c`.
5. Append `!` and move to `(nr, nc)`.
6. Join and return.

## Complexity

- **Time:** O(n + output length); each hop is at most 9 moves, so O(n).
- **Space:** O(n) for the output.
