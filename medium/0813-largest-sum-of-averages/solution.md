# 813. Largest Sum of Averages

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/largest-sum-of-averages/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into at most `k` non-empty contiguous pieces and add up the average of each piece. Return the largest total possible.

## Idea

Let `dp[i]` be the best score for the suffix starting at `i` using at most `g` pieces. With one piece it is just the suffix average. To allow one more piece, the first piece of the suffix is `nums[i..j-1]` for some `j > i`, followed by the best split of the rest with one piece fewer: `dp[i] = max(dp[i], avg(i, j) + dp[j])`. Prefix sums make each average O(1). Updating `i` from left to right lets one array serve both rounds, because `dp[j]` for `j > i` has not been updated yet in the current round. Since all numbers are non-negative, more pieces never hurt, so "at most `k`" and "exactly `k`" give the same answer.

## Steps

1. Build prefix sums.
2. Set `dp[i] = avg(i, n)` for every `i`.
3. Repeat `k - 1` times: for `i` from 0 to `n - 1`, for `j` from `i + 1` to `n - 1`, set `dp[i] = max(dp[i], avg(i, j) + dp[j])`.
4. Return `dp[0]`.

## Complexity

- **Time:** O(k · n²).
- **Space:** O(n).
