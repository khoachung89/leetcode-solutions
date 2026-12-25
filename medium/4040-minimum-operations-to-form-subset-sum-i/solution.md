# 4040. Minimum Operations to Form Subset Sum I

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each element can be doubled or halved (floor) repeatedly, with all doublings before any halving. Find the fewest operations so that some subset of the changed array sums to `sum`, or `-1`.

## Idea
Doubling `a` times and then halving `b` times gives `x · 2^(a-b)` when `a >= b`, or `floor(x / 2^(b-a))` otherwise, both reachable more cheaply by doing only one kind of operation. So each element offers a short list of (value, cost) choices: `x · 2^a` for cost `a`, or `floor(x / 2^b)` for cost `b`, keeping values between 1 and `sum`. Picking at most one choice per element is a group knapsack minimising cost.

## Steps
1. `dp[s]` = fewest operations to make total `s` from the elements seen so far; `dp[0] = 0`.
2. For each element, list its useful values with their cheapest cost.
3. New table = old table (element unused), then for each option `(v, c)` relax `new[s]` with `dp[s - v] + c`.
4. Return `dp[sum]` or `-1`.

## Complexity
- **Time:** O(n · sum · log sum).
- **Space:** O(sum).
