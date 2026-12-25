# 62. Unique Paths

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/unique-paths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot starts in the top-left cell of an `m x n` grid and may only step right or down. Count the different routes that bring it to the bottom-right cell.

## Idea

The last step into any cell comes either from the cell above or from the cell on the left, and those two groups of routes do not overlap. So

`paths(r, c) = paths(r - 1, c) + paths(r, c - 1)`

with `paths = 1` everywhere on the top row and the left column (only one straight route reaches them). Filling the grid row by row gives the answer in the bottom-right cell.

Only the previous row is ever needed, and it can be updated in place: before the update, `row[c]` still holds the value from the row above, and `row[c - 1]` already holds the new value to the left. So `row[c] += row[c - 1]` does the whole recurrence in one array of size `n`.

Combinatorics gives a closed form: every route is `m - 1` downs and `n - 1` rights in some order, so the count is `C(m + n - 2, m - 1)`. The DP avoids large intermediate products and generalises to grids with blocked cells (problem 63).

## Steps

1. `row = [1] * n`.
2. Repeat `m - 1` times: for `c` from 1 to `n - 1`, `row[c] += row[c - 1]`.
3. Return `row[n - 1]`.

## Complexity

- **Time:** O(m·n).
- **Space:** O(n).
