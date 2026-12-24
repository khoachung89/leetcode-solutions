# 2267. Check if There Is a Valid Parentheses String Path

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Matrix, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every cell of a grid holds `(` or `)`. Decide whether some path from the top-left to the bottom-right cell, moving only right or down, spells a balanced parentheses string.

## Idea

A bracket string is balanced exactly when its running balance (opens minus closes) never goes negative and ends at zero. So the only thing a path needs to remember is its current balance. For each cell we keep the set of balances that some valid-so-far path can have when it arrives there; a cell's set comes from the sets of the cell above and the cell to the left, shifted by `+1` or `-1`, dropping negatives. The answer is whether balance 0 is in the bottom-right cell's set.

Cheap early exits: the path has `m + n - 1` characters, so it must be even; the first cell must be `(` and the last `)`. A balance larger than half the path length can never return to zero, which caps every set at about `(m + n) / 2` values.

## Steps

1. Return false if `m + n - 1` is odd, the start is `)` or the end is `(`.
2. `reach[0][0] = {1}`.
3. For every other cell in row-major order, for every balance `b` present in the cell above or the cell to the left, add `b + delta` (delta = +1 for `(`, -1 for `)`) when it lies in `[0, limit]`.
4. Return whether `0` is reachable at the bottom-right.

## Complexity

- **Time:** O(m · n · (m + n)).
- **Space:** O(m · n · (m + n)) for the boolean table (one rolling row would bring it to O(n · (m + n))).
