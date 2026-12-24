# 1411. Number of Ways to Paint N × 3 Grid

**Difficulty:** Hard · **Tags:** Dynamic Programming, Graph Coloring · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the colourings of an `n × 3` grid with three colours such that no two cells sharing an edge have the same colour, modulo 10^9 + 7.

## Idea

Fill the grid row by row. A valid single row has 12 colourings, and they fall into two shapes: **ABA** (both ends equal, 6 rows) and **ABC** (all three different, 6 rows). By symmetry, how many rows can follow a row depends only on its shape, not on the actual colours. Checking one example of each shape:

- After an ABA row, the next row can be 3 ABA rows and 2 ABC rows.
- After an ABC row, the next row can be 2 ABA rows and 2 ABC rows.

So two counters are enough:

`aba' = 3·aba + 2·abc`, `abc' = 2·aba + 2·abc`, starting from `aba = abc = 6`.

## Steps

1. Set `aba = 6`, `abc = 6` for the first row.
2. Repeat `n - 1` times: compute the new pair from the formulas above, modulo 10^9 + 7.
3. Return `(aba + abc) mod 10^9 + 7`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
