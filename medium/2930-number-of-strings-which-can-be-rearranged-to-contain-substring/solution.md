# 2930. Number of Strings Which Can Be Rearranged to Contain Substring

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-strings-which-can-be-rearranged-to-contain-substring/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the lowercase strings of length `n` whose letters could be reordered so that `"leet"` appears as a contiguous block. Return the count modulo `10^9 + 7`.

## Idea

Reordering is free, so only the letter counts matter: a string is good exactly when it has at least one `l`, at least two `e` and at least one `t`. Counting good strings directly is awkward; counting the bad ones is easy with inclusion-exclusion.

Define three "bad" events: A = no `l`, B = fewer than two `e` (zero or one), C = no `t`. For a set of events, count strings that satisfy all of them:

- A or C alone: the letter is banned, `25^n`.
- B alone: no `e` gives `25^n`, exactly one `e` gives `n · 25^(n-1)` (choose its position).
- A∩C: `24^n`. A∩B and B∩C: `24^n + n · 24^(n-1)` each.
- A∩B∩C: `23^n + n · 23^(n-1)`.

Then

`good = 26^n - (3·25^n + n·25^(n-1)) + (3·24^n + 2n·24^(n-1)) - (23^n + n·23^(n-1))`,

all modulo `10^9 + 7` with fast modular exponentiation. A DP over "how many of `l`, `e`, `t` collected so far" (states capped at 1, 2, 1) also works in O(n), but the formula is O(log n).

## Steps

1. Write a modular power function.
2. Compute the four groups of terms above.
3. Combine them as `total - singles + pairs - triple`, normalise into `[0, MOD)`, and return.

## Complexity

- **Time:** O(log n) for the modular powers.
- **Space:** O(1).
