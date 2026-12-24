# 3655. XOR After Range Multiplication Queries II

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same as part I: each query multiplies every `k`-th element of `[l, r]` (from `l`) by `v` modulo 1e9+7, and we return the XOR of the final array. Now n and q go up to 1e5, so the direct simulation can be too slow.

## Idea

Split the queries by their step with a threshold `B ≈ sqrt(n)`:

- **Large step (`k >= B`)**: a query touches at most `n / B` positions, so simulate it directly.
- **Small step (`k < B`)**: group the queries by `k`. Along every chain `i, i+k, i+2k, ...` a query is a contiguous range, so use a *multiplicative* difference array: multiply `diff[l]` by `v` and `diff[last + k]` by `v^-1` (Fermat inverse, since the modulus is prime and `v >= 1`), where `last` is the final index the query touches. A prefix product with stride `k` (`diff[i] *= diff[i-k]`) then gives each element's total factor. Each distinct small `k` costs O(n), and there are fewer than `B` of them.

Since multiplication commutes, applying the two groups in any order gives the same final array.

## Steps

1. `B = max(1, floor(sqrt(n)))`.
2. For each query: if `k >= B`, apply it directly; otherwise store it under its `k`.
3. For each stored `k`: build `diff` filled with 1, record every query as above, run the stride-`k` prefix product, and multiply `nums[i]` by `diff[i]`.
4. Return the XOR of all values.

## Complexity

- **Time:** O((n + q) sqrt(n) + q log MOD).
- **Space:** O(n + q).
