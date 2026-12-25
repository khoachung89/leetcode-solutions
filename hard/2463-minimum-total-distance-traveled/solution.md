# 2463. Minimum Total Distance Traveled

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-total-distance-traveled/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Robots and factories sit on a number line. Each factory can repair at most a given number of robots, and every robot must walk to some factory. Find the smallest total walking distance.

## Idea

Sort robots and factories by position. In an optimal plan the assignment never crosses: if robot `a < b` went to factories `f > g`, swapping them costs no more. So, scanning factories from left to right, each factory serves a **contiguous block** of robots, and the blocks follow each other in order.

That gives a DP: `dp[i]` is the cheapest cost to repair the first `i` sorted robots using the factories processed so far. When a new factory at `pos` with capacity `limit` arrives, it can take the last `k` robots of the first `i` (for `k = 0 .. limit`):

`new[i] = min over k of dp[i - k] + sum of |robot[t] - pos| for t in i-k .. i-1`

The inner sum is built incrementally as `k` grows, so each `(factory, i, k)` triple is O(1).

Distances reach about 2 * 10^9 per robot, so the total needs 64-bit integers (`long` in C#).

## Steps

1. Sort `robot`, and sort `factory` by position.
2. Set `dp[0] = 0` and `dp[i] = infinity` for `i > 0`.
3. For each factory, copy `dp` into `new` (the factory takes nobody), then for every `i` grow `k` from 1 to `min(limit, i)`, adding the distance of robot `i - k` and relaxing `new[i]` with `dp[i - k] + cost`.
4. Replace `dp` by `new`; after all factories return `dp[n]`.

## Complexity

- **Time:** O(n log n + m log m + m * n * L), with `n` robots, `m` factories and `L` the largest limit (at most 100 each).
- **Space:** O(n) for the rolling DP row.
