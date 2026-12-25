# 3409. Longest Subsequence With Decreasing Adjacent Difference

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a subsequence in which the absolute differences between neighbours never increase from left to right, and return the longest possible length.

## Idea

A classic `O(n²)` DP over indices is too slow for `n = 10^4` once we also have to remember the last difference. The values, however, are small (at most 300), so index the state by **value** instead of position.

To append `x` after a subsequence ending in value `v`, the new difference `d = |x - v|` must be at most the previous last difference. So for each `(v, d)` we want the longest subsequence ending in `v` whose last difference is **at least** `d`. Keep exactly that: `best[v][d]`, a suffix maximum over differences. A lone element has no difference yet, which acts like an infinite one, so it counts for every `d` (value 1).

Processing `x`:
1. For every value `v` seen so far, the candidate is `best[v][|x - v|] + 1`, stored as `ext[d]` for the exact new difference `d`.
2. Fold `ext` into `best[x]` as a suffix maximum (from large `d` down to 0), never below 1.

All candidates are computed before `best[x]` changes, so `x` cannot extend itself through the same element (it can still follow an earlier equal value with difference 0).

## Steps

1. `V = max(nums)`; `best` is a `(V+1) x (V+1)` table of zeros.
2. For each `x`: build `ext` from all seen `v`; then sweep `d = V..0` keeping a running max (starting at 1) and raise `best[x][d]` to it.
3. The answer is the largest `best[x][0]`.

## Complexity

- **Time:** O(n · V), about 3 · 10^6 steps.
- **Space:** O(V²) for the table.
