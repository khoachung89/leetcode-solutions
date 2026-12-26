# 837. New 21 Game

**Difficulty:** Medium · **Tags:** Math, Dynamic Programming, Sliding Window, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/new-21-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from 0 points, a player keeps adding a uniformly random integer from `1` to `maxPts` while the total is below `k`, and stops as soon as it reaches `k` or more. Return the probability that the final total is at most `n`.

## Idea

Let `dp[i]` be the probability that the running total is ever exactly `i`. A total `i` can only be reached by one draw from a total `j` with `i - maxPts <= j <= i - 1`, and only if the player was still drawing there (`j < k`). Each such `j` sends `1/maxPts` of its probability to `i`:

`dp[i] = (sum of dp[j] for max(0, i - maxPts) <= j < min(i, k)) / maxPts`.

That sum moves by one position per step, so keep it as a sliding window instead of re-adding up to `maxPts` terms. The answer is the sum of `dp[i]` for the stopping totals `k <= i <= n`.

Shortcut: the final total is at most `k - 1 + maxPts`, so if `n` is at least that (or `k = 0`, meaning no draw at all), the answer is 1.

## Steps

1. If `k == 0` or `n >= k - 1 + maxPts`, return 1.
2. `dp[0] = 1`, `window = 1`, `result = 0`.
3. For `i = 1..n`: `dp[i] = window / maxPts`. If `i < k`, add `dp[i]` to `window`; otherwise add it to `result`.
4. If `i - maxPts` is a drawing total (`0 <= i - maxPts < k`), subtract `dp[i - maxPts]` from `window`, since it cannot reach `i + 1`.
5. Return `result`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for `dp` (only the last `maxPts` entries are ever read again).
