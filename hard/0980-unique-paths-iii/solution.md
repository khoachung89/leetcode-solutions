# 980. Unique Paths III

**Difficulty:** Hard · **Tags:** Array, Backtracking, Bit Manipulation, Matrix, Hamiltonian Path · [Problem on LeetCode](https://leetcode.com/problems/unique-paths-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A small grid has one start cell (1), one end cell (2), empty cells (0) and walls (-1). Count the 4-directional walks from start to end that step on every non-wall cell exactly once.

## Idea

This is a Hamiltonian-path count, which has no polynomial shortcut in general, but the grid holds at most 20 cells, so exhaustive search with backtracking is the intended approach. The only things to get right:

- **Know when a walk is complete.** Count the cells the walk must step on (every cell that is not a wall, start included). Carry the number still to visit; reaching the end cell counts as a valid walk only when the end is the last cell left.
- **Never revisit.** Mark the current cell as a wall while exploring from it and restore it afterwards (the "choose, explore, un-choose" pattern). Reusing the grid as the visited set keeps the code short.
- The end cell stops the walk immediately: a walk may not pass through it and continue.

## Steps

1. Scan the grid: find the start and count `todo` = number of non-wall cells.
2. `dfs(r, c, left)`: if `(r, c)` is the end, return 1 when `left == 1`, else 0.
3. Otherwise mark `(r, c)` as a wall, sum `dfs` over the in-bounds non-wall neighbours with `left - 1`, restore the cell, return the sum.
4. Return `dfs(start, todo)`.

## Complexity

- **Time:** O(3^k) in the worst case for `k` free cells (each step has at most 3 new directions); `k <= 20` keeps it small in practice.
- **Space:** O(k) recursion depth.
