# 1349. Maximum Students Taking Exam

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Maximum Flow, Maximum Matching, Bipartite Graph, Edmonds–Karp Algorithm, MPM Algorithm, Push-Relabel Algorithm, Minimum Cut, Matching (Graph), Flow Network, Dinic's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/maximum-students-taking-exam/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A classroom grid marks seats as usable (`.`) or broken (`#`). Seat as many students as possible so that no student can see a neighbour's paper: nobody directly to the left or right in the same row, and nobody diagonally ahead (front-left or front-right) in the row before.

## Idea

The rows are narrow (at most 8 columns), so a row's seating fits in a bitmask of at most 8 bits. All conflicts involve the same row or the row just before, so a DP over rows only needs to remember the previous row's mask.

- A mask is valid for a row if it uses only usable seats (`mask & ~free == 0`) and has no two adjacent students (`mask & (mask >> 1) == 0`).
- Two consecutive rows are compatible if no student has someone diagonally ahead: `mask & (prev << 1) == 0` and `mask & (prev >> 1) == 0`. Directly in front is allowed.

`dp[mask]` is the most students seated so far with the current row seated as `mask`; the new value is the best compatible previous value plus the number of bits in `mask`.

## Steps

1. Start with `dp[0] = 0` (an empty row before the first one) and every other mask impossible.
2. For each row, build its `free` mask of usable seats.
3. For each valid mask of this row, take the maximum of `dp[prev]` over compatible reachable `prev`, and add `popcount(mask)`.
4. Replace `dp` with the new row's table.
5. Return the largest value in the final table.

## Complexity

- **Time:** O(m · 4^n) for `m` rows and `n` columns, at most 8 · 65536 pair checks.
- **Space:** O(2^n) for two DP rows.
