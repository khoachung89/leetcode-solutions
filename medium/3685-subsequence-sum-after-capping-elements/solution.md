# 3685. Subsequence Sum After Capping Elements

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/subsequence-sum-after-capping-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every cap `x` from 1 to `n`, replace each element by `min(element, x)` and report whether some subsequence of the capped array sums to exactly `k`. Return the `n` answers as booleans.

## Idea

After sorting, a cap `x` splits the array in two: the values below `x` keep their own value, and all the others become identical copies of `x`. A target sum then uses some subset of the small values plus `j` copies of `x`, so the answer for `x` is "yes" when, for some `j` between 0 and the number of capped values, `k - j·x` is a reachable subset sum of the small values.

As `x` grows, the set of small values only gains elements, so a single subset-sum DP (or bitset) can be extended incrementally: each element is added exactly once, when `x` first exceeds it. Checking the copies costs at most `k / x + 1` lookups, which sums to O(k log n) over all caps.

## Steps

1. Sort the array; set `reach[0] = true`.
2. For `x = 1..n`: add every value `< x` not yet added to `reach` (0/1 knapsack, sums iterated downwards, capped at `k`).
3. Let `capped` be the number of values `>= x`. The answer for `x` is true if `reach[k - j·x]` holds for some `0 <= j <= capped` with `j·x <= k`.

## Complexity

- **Time:** O(n log n + n · k) for the DP (O(n · k / 64) with the Python bitset), plus O(k log n) for the checks.
- **Space:** O(k).
