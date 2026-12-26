# 304. Range Sum Query 2D - Immutable

**Difficulty:** Medium · **Tags:** Array, Design, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/range-sum-query-2d-immutable/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Wrap a fixed grid of integers in a class that answers many queries for the sum of an axis-aligned rectangle given by its top-left and bottom-right cells.

## Idea

Extend prefix sums to two dimensions: `pre[r][c]` holds the sum of the rectangle anchored at the top-left corner with `r` rows and `c` columns. Any rectangle is then the big anchored rectangle ending at its bottom-right corner, minus the strip above it, minus the strip to its left, plus the top-left corner block that was subtracted twice (inclusion-exclusion). The same rule, read the other way, builds the table in one pass.

## Steps

1. Allocate `pre` of size `(rows + 1) x (cols + 1)` filled with 0 (the extra row and column remove edge cases).
2. For every cell: `pre[r+1][c+1] = matrix[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c]`.
3. `sumRegion(r1, c1, r2, c2) = pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]`.

## Complexity

- **Time:** O(rows · cols) to build, O(1) per query.
- **Space:** O(rows · cols) for the table.
