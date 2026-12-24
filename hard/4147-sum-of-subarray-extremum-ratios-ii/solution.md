# 4147. Sum of Subarray Extremum Ratios II

**Difficulty:** Hard · **Tags:** Array, Math, Divide and Conquer, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same quantity as part I (sum over all subarrays of maximum divided by minimum, as a real number), but with up to `5 · 10^4` elements, so enumerating subarrays is too slow.

## Idea

Use divide and conquer. Split `[lo, hi]` at `mid`; subarrays fully inside each half are handled recursively, so we only need the subarrays `[l, r]` with `l <= mid < r`.

Walk `l` from `mid` down to `lo`, keeping the left part's maximum `LM` and minimum `Lm`. On the right side precompute prefix maxima `RM[r]` and prefix minima `Rm[r]`. Because `LM` only grows and `Lm` only shrinks as `l` moves left, two pointers give

- `p1` = first `r` with `RM[r] > LM` (from there on the maximum comes from the right),
- `p2` = first `r` with `Rm[r] < Lm` (from there on the minimum comes from the right),

and both only move right. The right half splits into at most three blocks:

1. `r < min(p1, p2)`: ratio `LM / Lm`, the same for every `r`.
2. `r >= max(p1, p2)`: ratio `RM[r] / Rm[r]`, a prefix sum.
3. Between the two: either `RM[r] / Lm` (prefix sum of `RM`, divided once) or `LM / Rm[r]` (`LM` times a prefix sum of `1 / Rm`).

Each level does linear work, so the total is O(n log n). Doubles keep the relative error far below the allowed `10^-5`.

## Steps

1. Single elements contribute 1 each.
2. For each split, build `RM`, `Rm` and prefix sums of `RM / Rm`, `RM` and `1 / Rm` over the right half.
3. Move `l` left, update `LM`, `Lm`, advance `p1`, `p2`, and add the three block contributions.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the arrays of one split, plus an O(log n) stack of pending ranges.
