# 2008. Maximum Earnings From Taxi

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-earnings-from-taxi/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A taxi drives one way along points 1 to `n` and can carry one passenger at a time. Each ride request has a pick-up point, a drop-off point and a tip; serving it earns the distance plus the tip. Choose rides (a new one may start where the previous ended) to maximise total earnings.

## Idea

This is weighted interval scheduling on a small coordinate range, so we can index the DP by position instead of sorting and binary searching. Let `dp[p]` be the best earnings once the taxi has reached point `p`. Arriving at `p` either happened with no passenger getting off there (`dp[p - 1]`), or by finishing some ride `(s, p, tip)`, which was free to start once the taxi had reached `s` (`dp[s] + p - s + tip`). Grouping rides by their end point makes each ride examined exactly once.

## Steps

1. Bucket every ride by its end point, storing `(start, end - start + tip)`.
2. `dp[0..n] = 0`. For `p = 1..n`: `dp[p] = max(dp[p - 1], max over rides ending at p of dp[start] + gain)`.
3. Return `dp[n]`. The total can exceed 2^31, so C# uses `long`.

## Complexity

- **Time:** O(n + m), where m is the number of rides.
- **Space:** O(n + m).
