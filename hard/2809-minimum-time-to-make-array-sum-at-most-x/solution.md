# 2809. Minimum Time to Make Array Sum At Most x

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each second every `nums1[i]` grows by `nums2[i]`, after which you may reset one entry of `nums1` to zero. Find the fewest seconds after which the sum of `nums1` can be at most `x`, or `-1` if that never happens.

## Idea

Resetting an index twice is pointless (only the last reset counts), so within `t` seconds we reset `t` distinct indices, one per second. Without resets the sum after `t` seconds is `sum1 + t * sum2`. Resetting index `i` at second `s` removes `nums1[i] + s * nums2[i]`. For a fixed chosen set, the removal is largest when the slowest grower is reset first and the fastest last (exchange argument). So sort indices by `nums2` ascending and run a 0/1 knapsack: `dp[j]` is the largest removal using `j` chosen items, where the item added as the `j`-th is reset at second `j`. Then the answer is the smallest `t` with `sum1 + t * sum2 - dp[t] <= x`. Waiting more than `n` seconds never helps, because the sum then only grows.

## Steps

1. Sort the pairs `(nums2[i], nums1[i])` by `nums2`.
2. For each pair `(b, a)` in order and `j` from high to low: `dp[j] = max(dp[j], dp[j-1] + a + b * j)`.
3. For `t = 0..n`, return the first `t` with `sum1 + sum2 * t - dp[t] <= x`.
4. Otherwise return `-1`.

## Complexity

- **Time:** O(n^2) for the DP plus O(n log n) for sorting.
- **Space:** O(n).
