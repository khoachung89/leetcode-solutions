# 640. Solve the Equation

**Difficulty:** Medium · **Tags:** Math, String, Simulation, Linear Algebra · [Problem on LeetCode](https://leetcode.com/problems/solve-the-equation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A linear equation in `x` is given as a string made of `+`, `-`, integers, `x` terms and one `=`. Return `x=<value>` for a unique integer solution, `Infinite solutions` if every `x` works, or `No solution` if none does.

## Idea

Any side of a linear equation collapses to `a·x + b`. Parse each side once into its total `x` coefficient and its total constant. Moving everything to one side gives `A·x = B` with `A = a_left - a_right` and `B = b_right - b_left`:

- `A ≠ 0`: the single answer is `B / A` (the problem guarantees it is an integer).
- `A = 0, B = 0`: every `x` works.
- `A = 0, B ≠ 0`: nothing works.

## Steps

1. Split the string at `=`.
2. Parse a side term by term: read an optional sign, then digits, then an optional `x`. An `x` with no digits means coefficient 1; `0x` is coefficient 0.
3. Compute `A` and `B` and return the matching string.

## Complexity

- **Time:** O(n), one pass over the string.
- **Space:** O(1) beyond the two halves of the split.
