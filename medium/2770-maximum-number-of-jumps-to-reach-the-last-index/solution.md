# 2770. Maximum Number of Jumps to Reach the Last Index

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at index 0 and jump only forward; a jump from `i` to `j` is allowed when the two values differ by at most `target`. Return the largest number of jumps on a path that ends at the last index, or `-1` if the last index cannot be reached.

## Idea

Jumps only go forward, so the indexes form a DAG in index order and "longest path" is easy: `dp[j]` is the most jumps of any path that ends at `j`. It is the best `dp[i] + 1` over reachable `i < j` whose value is within `target` of `nums[j]`. With n at most 1000, checking all pairs is fast enough.

## Steps

1. `dp[0] = 0`, every other entry `-1` (unreachable).
2. For each `j` from 1, for each `i < j` with `dp[i] != -1` and `|nums[j] - nums[i]| <= target`, set `dp[j] = max(dp[j], dp[i] + 1)`.
3. Return `dp[n - 1]`.

The difference can reach 2 * 10^9, so compute it in 64 bits in C#.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
