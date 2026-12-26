# 1317. Convert Integer to the Sum of Two No-Zero Integers

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split a positive integer `n` (at least 2) into two positive integers `a + b = n` such that neither `a` nor `b` contains the digit `0` when written in decimal. Any such pair is accepted.

## Idea

Just try `a = 1, 2, 3, ...` and set `b = n - a`. Checking a number for a zero digit takes one loop over its digits (`x % 10`, then `x / 10`).

Why does this end fast? Numbers with a zero digit are rare among small values: among `1..9` there are none, and a zero appears in `b` only for a few special `a`. In practice the loop stops after a handful of tries (for example `n = 10` gives `1 + 9`, `n = 100` gives `1 + 99`, `n = 10000` gives `1 + 9999`), and even in the worst case it visits at most `n` values, which is tiny here (`n <= 10^4`).

A pair always exists, so the fallback `[]` at the end is never reached.

## Steps

1. For `a` from `1` to `n - 1`:
   1. Let `b = n - a`.
   2. If neither `a` nor `b` has a `0` digit, return `[a, b]`.

## Complexity

- **Time:** O(n log n) in the worst case (each check reads O(log n) digits); in practice only a few values of `a` are tried.
- **Space:** O(1).
