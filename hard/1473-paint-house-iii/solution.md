# 1473. Paint House III

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/paint-house-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of `m` houses is to be coloured with `n` colours; some houses already have a fixed colour, the others cost `cost[i][c]` to paint with colour `c`. A neighbourhood is a maximal run of equal colours. Return the cheapest way to finish the row with exactly `target` neighbourhoods, or `-1` if that is impossible.

## Idea

Whether house `i` starts a new neighbourhood depends only on its colour and the previous house's colour. So the state after house `i` is (colour of house `i`, neighbourhoods so far), and the DP is:

`dp[i][c][t] = paint(i, c) + min(dp[i-1][c][t], min over c' != c of dp[i-1][c'][t-1])`

where `paint` is 0 for an already coloured house and the state is impossible if `c` differs from that fixed colour. The inner "min over other colours" would cost O(n); keeping, for each `t`, the smallest and second-smallest value over colours of the previous house (and which colour gave the smallest) answers it in O(1): use the smallest unless it came from `c` itself, then use the second.

## Steps

1. Initialise house 0: `dp[c][1] = cost[0][c]` if unpainted, `0` for its fixed colour, infinity otherwise.
2. For each later house, compute `best1[t]`, `best1Colour[t]`, `best2[t]` over the previous `dp`.
3. For each allowed colour `c` and `t` in `1..target`, set `next[c][t] = paint + min(dp[c][t], other(t - 1, c))`.
4. The answer is `min over c of dp[c][target]`, or `-1` if it is infinite.

## Complexity

- **Time:** O(m · n · target).
- **Space:** O(n · target) with rolling layers.
