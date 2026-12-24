# 3154. Find Number of Ways to Reach the K-th Stair

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Bit Manipulation, Memoization, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting on stair 1 with a jump counter of 0, a move is either one step down (not twice in a row, and not below stair 0) or a jump up by `2^jump` that then increments `jump`. Count the move sequences that end on stair `k` (passing through `k` earlier is allowed).

## Idea

The up-jumps are forced in size: after `j` of them Alice has gone up `1 + 2 + ... + 2^(j-1) = 2^j - 1`, so without down-steps she stands on `2^j`. Each down-step subtracts 1, so to finish on `k` after `j` jumps she needs exactly `d = 2^j - k` down-steps. Down-steps cannot be consecutive, so they sit in the `j + 1` gaps around the jumps (before the first, between, after the last), at most one per gap: `C(j + 1, d)` ways, valid when `0 <= d <= j + 1`. The "not below 0" rule never bites, because one down-step per gap keeps her at or above stair 0. Since `2^j` grows fast, only about 31 values of `j` can work for `k <= 10^9`.

## Steps

1. For `j = 0 .. 31`: let `d = 2^j - k`.
2. If `0 <= d <= j + 1`, add `C(j + 1, d)` to the answer.
3. Return the sum. (JS/TS/C# precompute Pascal's triangle up to row 32; Python uses `math.comb`.)

## Complexity

- **Time:** O(log k) terms (plus O(32^2) for Pascal's triangle).
- **Space:** O(1) (a fixed 33 x 33 table).
