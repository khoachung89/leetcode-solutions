# 1049. Last Stone Weight II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Problem on LeetCode](https://leetcode.com/problems/last-stone-weight-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Stones are smashed two at a time, and a collision leaves only the difference of the two weights. Choosing the pairs freely, find the smallest weight that can remain at the end (0 if nothing remains).

## Idea

Follow the signs. Every collision subtracts one weight from another, and the leftover takes part in later collisions, so the final weight is always a sum of the stones where each stone gets a `+` or a `-`. Conversely, any split of the stones into two groups can be played out as collisions, ending with the absolute difference of the two group sums (or a smaller one). So the question becomes: split the stones into two groups whose sums are as close as possible.

If one group sums to `s` and the total is `T`, the result is `T - 2s`. We want the largest reachable `s` that is at most `T / 2`, which is a classic 0/1 knapsack subset-sum.

## Steps

1. Compute the total `T` and `half = T // 2`.
2. Keep a boolean array `can[0..half]` with `can[0] = true`.
3. For each stone `w`, for `s` from `half` down to `w`: `can[s] |= can[s - w]`. Going downwards makes each stone count at most once.
4. Return `T - 2s` for the largest `s` with `can[s]` true.

## Complexity

- **Time:** O(n * T), with `T` the total weight (at most 30 * 100).
- **Space:** O(T).
