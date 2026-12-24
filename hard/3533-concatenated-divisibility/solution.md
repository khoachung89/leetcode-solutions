# 3533. Concatenated Divisibility

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/concatenated-divisibility/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Arrange all numbers of the array (at most 13 of them) in some order so that writing their decimal forms one after another gives a number divisible by `k` (`k <= 100`). Among all such orders return the lexicographically smallest one as a list, or an empty list if none exists.

## Idea

The concatenated number is far too large to build, but divisibility only needs the remainder: appending `x` (with `d` digits) to a prefix with remainder `r` gives remainder `(r·10^d + x) mod k`. So a partial arrangement is fully described by *which* numbers are used and the current remainder: at most 2^13 · 100 states.

To get the lexicographically smallest order we decide the arrangement from the front, trying numbers in increasing order and taking the first one that still allows a valid completion. That needs a feasibility table computed backwards: `good[mask][r]` is true when the numbers outside `mask` can be appended to a prefix with remainder `r` so the final remainder is 0. With it, the greedy choice never runs into a dead end.

## Steps

1. Sort the numbers; precompute `10^digits mod k` and `x mod k` for each.
2. `good[full][r] = (r == 0)`. For masks from `full - 1` down to 0 and each `r`, `good[mask][r]` is true if some unused `i` has `good[mask | 1<<i][(r·shift[i] + rem[i]) mod k]`.
3. If `good[0][0]` is false, return `[]`.
4. Otherwise start from `mask = 0, r = 0` and, `n` times, append the smallest unused number whose transition stays good.

## Complexity

- **Time:** O(2^n · k · n).
- **Space:** O(2^n · k).
