# 52. N-Queens II

**Difficulty:** Hard · **Tags:** Backtracking, Algorithm X · [Problem on LeetCode](https://leetcode.com/problems/n-queens-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many ways there are to put `n` queens on an `n x n` board with no two attacking each other. Only the number is needed, not the boards.

## Idea

This is the same search as [51. N-Queens](../0051-n-queens/solution.md): one queen per row, chosen row by row, backtracking when a row has no safe column. Because we only count, the state can shrink to three integers used as bitmasks, one bit per column of the current row:

- `cols`: columns that already hold a queen.
- `diag`: columns attacked by a diagonal coming down from earlier queens. Moving to the next row shifts every such attack one column over, so it is shifted left by 1.
- `anti`: columns attacked by an anti-diagonal; these shift the other way (right by 1).

The free columns of a row are `full & ~(cols | diag | anti)`, where `full` has the lowest `n` bits set. `free & -free` picks the lowest free column in O(1).

## Steps

1. `full = (1 << n) - 1`.
2. `count(cols, diag, anti)`:
   - If `cols == full`, all `n` queens are placed: return 1.
   - Otherwise loop over the free columns: take `bit = free & -free`, remove it from `free`, and add `count(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1)`.
3. Return `count(0, 0, 0)`.

Masking `diag` with `full` drops attacks that slide off the edge of the board.

## Complexity

- **Time:** O(n!) in the worst case, with heavy pruning; each step is a few bit operations.
- **Space:** O(n) for the recursion.
