# 1959. Minimum Total Space Wasted With K Resizing Operations

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`nums[t]` is how many items an array must hold at moment `t`. The array's capacity can be chosen freely at the start and changed at most `k` times afterwards; at each moment the waste is capacity minus `nums[t]`. Minimise the total waste.

## Idea

The `k` resizes cut the timeline into at most `k + 1` consecutive blocks, each with one fixed capacity. Inside a block the best capacity is the block's maximum, so a block `nums[l..r]` costs `max * (r - l + 1) - sum`. The problem becomes: split the array into at most `k + 1` contiguous blocks with the least total cost, a classic partition DP.

Let `dp[i][s]` be the least waste for the first `i` moments using exactly `s` blocks. The last block is `nums[l..i-1]` for some `l < i`, so `dp[i][s] = min over l of dp[l][s - 1] + cost(l, i - 1)`. Iterating `l` from `i - 1` down to `0` lets us keep the block's running max and sum, so each cost is O(1).

## Steps

1. Fill `dp` with infinity; `dp[0][0] = 0`.
2. For each `i` from 1 to `n`, walk `l` from `i - 1` down to 0, updating the block max and sum, and relax `dp[i][s]` for every `s` from 1 to `k + 1`.
3. Return the minimum of `dp[n][s]` over `s` from 1 to `k + 1`.

## Complexity

- **Time:** O(n^2 * k).
- **Space:** O(n * k).
