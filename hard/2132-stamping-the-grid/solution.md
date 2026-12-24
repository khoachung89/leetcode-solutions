# 2132. Stamping the Grid

**Difficulty:** Hard · **Tags:** Array, Greedy, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/stamping-the-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary grid has occupied cells (1) and empty cells (0). Stamps of a fixed size (no rotation) may be placed anywhere inside the grid, may overlap each other, but must lie entirely on empty cells. Decide whether every empty cell can be covered.

## Idea

Overlaps are free, so there is no reason to skip a legal placement: placing a stamp everywhere it fits can only cover more. The answer is "yes" exactly when every empty cell is covered by at least one legal placement.

Two prefix-sum tools make that fast:

- A **2D prefix sum** of the grid tells in O(1) whether a stamp-sized rectangle contains no occupied cell, so each of the O(mn) top-left corners is tested in O(1).
- A **2D difference array** records "add 1 to this rectangle" in O(1) per legal stamp (four corner updates); a 2D prefix sum over it then gives, for every cell, how many stamps cover it.

## Steps

1. Build `pre`, the 2D prefix sum of occupied cells.
2. For each top-left corner `(i, j)` where the stamp fits inside the grid, check the rectangle's occupied count via `pre`. If it is 0, add +1 at `(i, j)`, -1 at `(i, j + w)` and `(i + h, j)`, and +1 at `(i + h, j + w)` in `diff`.
3. Prefix-sum `diff` into `cover`. If some empty cell has `cover == 0`, return `false`.
4. Otherwise return `true`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(m · n) for the prefix and difference arrays.
