# 1247. Minimum Swaps to Make Strings Equal

**Difficulty:** Medium · **Tags:** Math, String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two strings of equal length contain only `x` and `y`. One move swaps a character of the first string with a character of the second string (any two positions). Return the fewest moves that make the strings equal, or -1 if that cannot happen.

## Idea

Positions that already match never need touching. The mismatches come in two kinds: `x` over `y` (call their count `xy`) and `y` over `x` (`yx`).

- Two mismatches of the **same** kind are fixed by one swap: for `x/y` at `i` and `x/y` at `j`, swap `s1[i]` with `s2[j]`, and both columns match.
- One `x/y` and one `y/x` need **two** swaps (first turn one of them into the other kind with a swap inside a column, then use the rule above).

Every swap fixes at most two mismatches, so pair equal kinds as much as possible. The total number of `x`'s must be even for a solution to exist, which comes down to `xy + yx` being even. Then `xy` and `yx` are both even or both odd, and the answer is `xy / 2 + yx / 2`, plus 2 when both are odd.

## Steps

1. Count `xy` and `yx` over all positions.
2. If `xy + yx` is odd, return -1.
3. Return `xy // 2 + yx // 2 + 2 * (xy % 2)`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
