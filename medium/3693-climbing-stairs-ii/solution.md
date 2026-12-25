# 3693. Climbing Stairs II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/climbing-stairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start on step 0 and reach step `n`, jumping 1, 2 or 3 steps at a time. Landing on step `j` (1-indexed in `costs`) costs `costs[j-1]` plus the square of the jump length. Return the cheapest total.

## Idea

The cost of reaching step `j` depends only on where the last jump started, which is one of the three previous steps. So `dp[j] = costs[j-1] + min(dp[j-1] + 1, dp[j-2] + 4, dp[j-3] + 9)`, skipping starts below 0, with `dp[0] = 0`. This is the classic climbing-stairs recurrence with a minimum instead of a sum.

## Steps

1. `dp[0] = 0`.
2. For `j = 1..n`, take the best of the up to three previous steps plus the squared jump, then add `costs[j-1]`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) (three rolling variables would make it O(1)).
