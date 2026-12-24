# 2681. Power of Heroes

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/power-of-heroes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every non-empty subset of the array, its power is (largest element)² × (smallest element). Return the sum of the powers of all subsets, modulo 10^9 + 7.

## Idea

Only the maximum and the minimum of a subset matter, and the order of elements in the array does not, so sort it. Fix `nums[i]` as the maximum of the subset (taking the latest index among equal values). The minimum is either `nums[i]` itself (subset `{nums[i]}`) or some earlier `nums[j]`, and then any of the `i - j - 1` elements between them may be in or out: `2^(i-j-1)` subsets. So the contribution of `nums[i]` is `nums[i]² · (nums[i] + s_i)` with `s_i = Σ_{j<i} nums[j] · 2^(i-j-1)`. That weighted sum updates in O(1): `s_{i+1} = 2 · s_i + nums[i]`.

## Steps

1. Sort the array.
2. Keep `s = 0` and `total = 0`.
3. For each `x` in order: `total += x² · (s + x)`, then `s = 2s + x`, all modulo 10^9 + 7.
4. Return `total`.

## Complexity

- **Time:** O(n log n) for sorting; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
