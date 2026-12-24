# 3082. Find the Sum of the Power of All Subsequences

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The "power" of a subsequence is the number of its own subsequences whose sum equals `k`. Add up the power of every subsequence of `nums`, modulo `10^9 + 7`.

## Idea

Turn the double sum around. We are counting pairs `(T, S)` where `S` is a subsequence of `nums`, `T` is a subsequence of `S`, and `sum(T) = k`. Look at each element on its own: it can be

- outside `S` (and so outside `T`),
- inside `S` but not inside `T`,
- inside both.

The first two choices leave the inner sum unchanged, the third adds the element. So this is a 0/1 knapsack where "skip" has weight 2 instead of 1:

`ways[s] = 2 · ways[s] + ways[s - x]`

starting from `ways[0] = 1` (both empty). The answer is `ways[k]`. Equivalently, every subset `T` with sum `k` is counted `2^(n - |T|)` times, once for each way to choose the rest of `S`.

## Steps

1. `ways = [1, 0, ..., 0]` of length `k + 1`.
2. For each `x`, for `s` from `k` down to 0, set `ways[s] = (2 · ways[s] + (s ≥ x ? ways[s - x] : 0)) mod M`.
3. Return `ways[k]`.

## Complexity

- **Time:** O(n · k).
- **Space:** O(k).
