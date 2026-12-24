# 3177. Find the Maximum Length of a Good Subsequence II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same task as 3176: find the longest subsequence of `nums` in which at most `k` neighbouring pairs hold different values. Here `nums` is ten times longer, so the O(n^2 · k) DP over pairs of indexes is too slow.

## Idea

Build the subsequence left to right and describe a partial one by two things only: the value it ends with and how many changes it has used. Let `dp[v][j]` be the longest subsequence ending with value `v` that uses at most `j` changes, and `best[j]` the largest `dp[v][j]` over all values.

When `x` arrives it can be appended in two ways:
- after a subsequence that already ends with `x`: no new change, giving `dp[x][j] + 1`;
- after the best subsequence of any ending with one change fewer: `best[j - 1] + 1` (if that one ends with `x` too, the real count is even better, so the bound stays valid).

So `dp[x][j] = max(dp[x][j], best[j - 1]) + 1`. Going through `j` from `k` down to 0 makes sure `best[j - 1]` still holds its value from before `x`, so `x` is never appended to itself. After each update raise `best[j]`. The answer is `best[k]`.

The naive DP over pairs of indexes is O(n^2 · k); keeping `best` turns the inner "look at every earlier index" into O(1), so each element costs O(k). A hash map from value to its row keeps memory at O(distinct · k).

## Steps

1. `best[0..k] = 0`; `dp` is an empty map from value to an array of `k + 1` zeros.
2. For each `x`, for `j = k..0`: `row[j] = max(row[j], j > 0 ? best[j - 1] : 0) + 1`, then `best[j] = max(best[j], row[j])`.
3. Return `best[k]`.

## Complexity

- **Time:** O(n · k).
- **Space:** O(d · k) for `d` distinct values.
