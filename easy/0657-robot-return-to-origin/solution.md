# 657. Robot Return to Origin

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/robot-return-to-origin/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A robot starts at the origin and follows a string of moves (up, down, left, right, one step each). Say whether it ends where it started.

## Idea

The order of moves does not matter, only the net displacement. Each `U` is cancelled by a `D` and each `R` by an `L`. Keep two counters, `x` and `y`, and check that both are zero at the end (equivalently: the number of `U` equals the number of `D`, and the number of `L` equals the number of `R`).

## Steps

1. Start with `x = y = 0`.
2. For each move: `U` adds 1 to `y`, `D` subtracts 1, `R` adds 1 to `x`, `L` subtracts 1.
3. Return whether `x == 0` and `y == 0`.

## Complexity

- **Time:** O(n) for one pass over the moves.
- **Space:** O(1).
