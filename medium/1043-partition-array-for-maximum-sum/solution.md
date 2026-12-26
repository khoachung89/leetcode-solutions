# 1043. Partition Array for Maximum Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/partition-array-for-maximum-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut an array into contiguous blocks of length at most `k`. Every element in a block is then replaced by the block's maximum. Return the largest possible sum of the resulting array.

## Idea

Look at the last block. If it has length `len`, it contributes `len * max(last len elements)` and the rest is the same problem on a shorter prefix. So `dp[i]` (best value for the first `i` elements) only depends on `dp[i-1] .. dp[i-k]`. Growing the block leftwards one element at a time lets us keep its maximum in O(1).

## Steps

1. `dp[0] = 0`.
2. For `i = 1..n`, set `peak = 0` and for `len = 1..min(k, i)`:
   update `peak = max(peak, arr[i - len])` and `dp[i] = max(dp[i], dp[i - len] + peak * len)`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n * k).
- **Space:** O(n) for the table.
