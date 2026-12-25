# 3988. Create Grid With Exactly K Paths I

**Difficulty:** Medium · **Tags:** Array, Math, Matrix, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/create-grid-with-exactly-k-paths-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Build an `m x n` grid of free and blocked cells that has exactly `k` right/down paths from the top-left to the bottom-right cell, or return an empty list when no such grid exists (`k <= 4`).

## Idea
A grid one cell wide has exactly one path, so there only `k = 1` works. Otherwise the open grid has the most paths, `C(m+n-2, m-1)`, so a larger `k` is impossible.

To get exactly `k` paths, make the route forced except for one choice. Open the first `k` cells of row 0, the whole of row 1 and the last column below row 1; block everything else. A path walks right along row 0, steps down into row 1 at one of `k` columns, then has only one way to the corner. That gives `k` paths whenever `k <= n`; when `k <= m`, build the same strip for the transposed grid and transpose it back.

The only case left with a valid answer is `k = 4` on a 3 x 3 grid (for 2 x 2 and 2 x 3 the open grid has fewer than 4 paths). Blocking the top-right and bottom-left corners leaves a diamond of five open cells through the centre: two ways to reach the centre times two ways to leave it.

## Steps
1. If one side is 1: return the single open row/column when `k = 1`, else `[]`.
2. If `k <= n`, return the two-row strip; if `k <= m`, return the transposed strip.
3. If both sides are at least 3 (only 3 x 3 with `k = 4` gets here), open everything except the top-right and bottom-left corners.
4. Otherwise return `[]`.

## Complexity
- **Time:** O(m * n) to write the grid.
- **Space:** O(m * n) for the output.
