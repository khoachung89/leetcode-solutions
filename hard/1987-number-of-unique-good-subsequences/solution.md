# 1987. Number of Unique Good Subsequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-unique-good-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A "good" subsequence of a binary string is non-empty and has no leading zero, so it either starts with `'1'` or is exactly `"0"`. Count the **distinct** good subsequences, modulo `10^9 + 7`.

## Idea

Handle `"0"` separately (it counts once if the string contains a `'0'`) and count the distinct subsequences that start with `'1'`, grouped by their **last** character: `end0` and `end1`.

When the scan reaches a `'1'`, the distinct subsequences ending in `'1'` that can be formed up to here are exactly: every subsequence counted so far (ending in either digit) with this `'1'` appended, plus `"1"` on its own. These are all distinct from each other, and they include every old one ending in `'1'` (an old `x1` is the same string as `x` + this `'1'`), so
`end1 = end0 + end1 + 1`.

A `'0'` works the same way but cannot start a good subsequence: `end0 = end0 + end1`.

The trick that avoids double counting is that the **latest** occurrence of a digit can always stand in for an earlier one, so recomputing the whole "ends in c" group at each `c` counts each string once.

## Steps

1. `end0 = end1 = 0`, `hasZero = 0`.
2. For each character: on `'1'`, `end1 = end0 + end1 + 1`; on `'0'`, `end0 = end0 + end1` and `hasZero = 1` (all mod `10^9 + 7`).
3. Return `end0 + end1 + hasZero`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
