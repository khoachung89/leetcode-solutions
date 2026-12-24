# 2902. Count of Sub-Multisets With Bounded Sum

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming, Sliding Window, Knapsack Problem, Multiple Knapsack · [Problem on LeetCode](https://leetcode.com/problems/count-of-sub-multisets-with-bounded-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the multisets that can be drawn from the array (equal values are interchangeable, so only how many copies of each value we take matters) whose sum lies in `[l, r]`, modulo `10^9 + 7`.

## Idea

Group the array by value. A value `v` that appears `c` times contributes `0, v, 2v, ..., cv` to the sum: a bounded knapsack item. With `dp[s]` the number of ways to reach sum `s`, adding that item gives

`new[s] = dp[s] + dp[s - v] + ... + dp[s - c*v]`.

This is a window sum along each residue class modulo `v`, so it updates in O(1): `new[s] = new[s - v] + dp[s] - dp[s - (c+1)*v]`. Since the total sum is small, there are only O(sqrt(sum)) distinct values, and the whole DP is O(sqrt(sum) * r).

Zeros never change the sum; any of `0..z` copies can be added to each multiset, so the answer is multiplied by `z + 1`.

## Steps

1. Count each value; pull out the number of zeros `z`.
2. `dp = [1, 0, ..., 0]` of length `r + 1`.
3. For every value `v <= r` with count `c`, build `new` from left to right with the sliding-window formula above (mod `10^9 + 7`).
4. Return `(z + 1) * sum(dp[l..r])` modulo `10^9 + 7`.

## Complexity

- **Time:** O(k * r), where `k` is the number of distinct values, at most about `sqrt(2 * sum)`.
- **Space:** O(r) for two DP rows.
