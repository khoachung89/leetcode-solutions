# 1928. Minimum Cost to Reach Destination in Time

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Graph Theory, Dijkstra's Algorithm · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities `0..n-1` are joined by two-way roads, each taking some minutes (there may be several roads between the same pair). Every visit to a city, the start and the end included, costs that city's fee. Travel from city 0 to city `n-1` within `maxTime` minutes as cheaply as possible, or report `-1`.

## Idea

Two quantities compete: time (a hard limit) and cost (to minimise). Plain Dijkstra on cost alone fails, because the cheapest route may be too slow and a pricier one might still fit. But time is a small integer (at most 1000), so it can be part of the state.

Let `dp[t][v]` be the cheapest total fee to be at city `v` after exactly `t` minutes. Every road `(x, y, w)` gives

`dp[t][y] = min(dp[t][y], dp[t - w][x] + fee[y])` and the same with `x` and `y` swapped.

Since every road takes at least one minute, `dp[t]` depends only on smaller times, so filling `t = 1, 2, ..., maxTime` in order is correct. The answer is the minimum of `dp[t][n-1]` over all `t`. Revisiting a city is allowed by the DP but never helps because fees are positive.

## Steps

1. Fill `dp` with infinity; `dp[0][0] = fee[0]`.
2. For `t` from 1 to `maxTime`, for every road `(x, y, w)` with `w <= t`, relax `dp[t][y]` from `dp[t - w][x]` and `dp[t][x]` from `dp[t - w][y]`.
3. Take the minimum of `dp[t][n-1]`; return `-1` if it is still infinity.

## Complexity

- **Time:** O(maxTime * (E + n)), about 2 * 10^6 steps at the limits.
- **Space:** O(maxTime * n).
