# 1718. Construct the Lexicographically Largest Valid Sequence

**Difficulty:** Medium · **Tags:** Array, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build an array of length `2n - 1` in which `1` appears once and every number from `2` to `n` appears exactly twice, with the two copies of `v` exactly `v` positions apart. Among all such arrays, return the lexicographically largest.

## Idea

Lexicographic order is decided by the earliest position that differs, so fill the array **from left to right** and, at each empty cell, try the **largest** unused number first. Placing `v` at cell `i` also fixes its twin at `i + v`. If the rest cannot be completed, undo and try the next smaller number.

Because candidates are tried in decreasing order at every cell, the first complete array found is the largest one, and the search can stop there. A valid arrangement always exists, and with `n <= 20` the greedy order finds it after very little backtracking.

## Steps

1. `res` has `2n - 1` zeros; `used[v]` marks placed numbers.
2. `place(i)`: move `i` to the first empty cell; if past the end, succeed.
3. For `v = n..1` not used: the twin cell is `j = i + v` (or `i` itself for `1`). If `j` is inside the array and empty, write `v` at `i` and `j`, recurse on `i + 1`, and on failure clear both cells.
4. Return `res` after the first success.

## Complexity

- **Time:** exponential in the worst case, but tiny in practice for `n <= 20` because the largest-first order succeeds almost immediately.
- **Space:** O(n) for the array, the flags and the recursion.
