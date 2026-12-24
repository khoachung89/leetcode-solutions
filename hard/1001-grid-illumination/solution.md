# 1001. Grid Illumination

**Difficulty:** Hard · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/grid-illumination/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Lamps sit on some cells of a huge n x n grid; a lit lamp lights its whole row, column and both diagonals. For each query cell, report whether it is lit, then switch off any lamp on that cell or on its eight neighbours.

## Idea

The grid can be 10^9 wide, so we can never store it. A cell is lit exactly when at least one lamp shares its row, its column, its `r - c` diagonal or its `r + c` anti-diagonal. Keep four hash maps that count lamps per row, column, diagonal and anti-diagonal, plus a set of lamp positions. A query is then four lookups, and switching off a lamp is four decrements.

## Steps

1. Put every lamp in a set (a lamp listed twice is still one lamp) and add 1 to its row, column, `r - c` and `r + c` counters.
2. For each query `(r, c)`: the answer is 1 if any of the four counters for that cell is positive, else 0.
3. Then visit the 3 x 3 block around `(r, c)`; for each cell in the lamp set, remove it and subtract 1 from its four counters.

Duplicate lamps must be added once only, otherwise one removal would leave a phantom count behind. In C# the cell key is `r * n + c` as a `long`, so neighbours outside the grid are skipped to avoid wrapping onto another row.

## Complexity

- **Time:** O(L + Q), with L lamps and Q queries (each query does 4 lookups and 9 set checks).
- **Space:** O(L) for the set and the counters.
