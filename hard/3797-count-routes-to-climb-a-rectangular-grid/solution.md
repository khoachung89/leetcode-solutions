# 3797. Count Routes to Climb a Rectangular Grid

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the walks (mod 1e9+7) that start on any open cell of the bottom row and finish on the top row of a grid with blocked cells. Each step goes to a different open cell within Euclidean distance `d`, either in the same row or in the row just above, and two sideways steps in a row are not allowed.

## Idea

Inside one row a route does at most one sideways step before it must climb, so its life in a row has two phases:

- `enter[c]`: ways to have just arrived at column `c` (the start for the bottom row, or a climb from below);
- `ready[c]`: ways to stand on `c` after the optional sideways step, i.e. `enter[c]` plus `enter[c']` for every other open `c'` with `|c - c'| <= d`. That is simply the window sum of `enter` over `[c - d, c + d]`.

Climbing one row means the column changes by at most `up = floor(sqrt(d^2 - 1))` (because the row difference is 1), so the next row's `enter[c]` is the window sum of `ready` over `[c - up, c + up]`. Both windows are prefix-sum queries. On the top row a route may stop either right after arriving or after one sideways step, which is exactly `sum(ready)`.

## Steps

1. `up = isqrt(d*d - 1)`.
2. `enter` = 1 for every open cell of the bottom row.
3. For each row from the bottom: `ready` = window sum of `enter` with radius `d` (0 on blocked cells).
4. On the top row return the sum of `ready`; otherwise `enter` for the row above = window sum of `ready` with radius `up` (0 on blocked cells).

## Complexity

- **Time:** O(n * m), two prefix sums per row.
- **Space:** O(m).
