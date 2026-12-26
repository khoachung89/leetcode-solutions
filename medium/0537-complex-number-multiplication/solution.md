# 537. Complex Number Multiplication

**Difficulty:** Medium · **Tags:** Math, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/complex-number-multiplication/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two complex numbers are given as strings of the form `a+bi` (either part may be negative, written as `+-` for the imaginary one). Return their product in the same string form.

## Idea

The work is all in parsing and formatting; the math is one line. Expanding `(a + bi)(c + di)` and using `i^2 = -1` gives:

- real part `ac - bd`,
- imaginary part `ad + bc`.

To parse, split at the **first** `+`: everything before it is the real part (possibly with a leading `-`), everything after it up to the trailing `i` is the imaginary part (possibly with its own `-`). The output keeps the `+` even when the imaginary part is negative, which a plain `"{x}+{y}i"` template produces naturally.

## Steps

1. Find the first `+` in each string; parse the integer before it and the integer between it and the final `i`.
2. Compute `ac - bd` and `ad + bc`.
3. Return `"{real}+{imag}i"`.

## Complexity

- **Time:** O(L), linear in the length of the inputs.
- **Space:** O(1) besides the output string.
