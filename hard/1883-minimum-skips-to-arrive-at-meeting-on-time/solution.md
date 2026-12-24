# 1883. Minimum Skips to Arrive at Meeting On Time

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A trip is a sequence of roads driven at a fixed speed. After each road except the last you must rest until the next whole hour, unless you spend a "skip" to leave at once. Return the fewest skips that bring you to the end within a given number of hours, or -1 if even skipping every rest is too slow.

## Idea

For a fixed number of skips used so far, arriving earlier is never worse, so a DP that keeps the **earliest arrival time for each skip count** is enough: `dp[j]` after the first `i` roads.

For the next road of length `d`, either rest (round the arrival up to the next whole hour) or skip (use one more skip, no rounding):

`new[j] = min(roundUp(dp[j] + d), dp[j - 1] + d)`

The last road needs no rest, so its length is simply added at the end. The answer is the smallest `j` with `dp[j] + dist[last] <= hoursBefore`.

**Avoid floating point.** Times like `d / speed` are fractions, and comparing rounded floats is a classic way to fail this problem (`ceil` of `2.0000000001`). Multiply every time by `speed`: a road then costs exactly `d` units, a whole hour is a multiple of `speed`, and rounding up becomes `ceil(x / speed) * speed` on integers. The deadline becomes `hoursBefore * speed`, which needs 64-bit integers.

Updating `j` from high to low lets one array hold the DP, because `dp[j - 1]` is read before it is overwritten.

## Steps

1. `dp[0] = 0`, other entries infinity.
2. For each road `i` except the last, for `j` from `i + 1` down to 0: `dp[j] = min(roundUp(dp[j] + d), dp[j - 1] + d)` (missing terms are infinity).
3. Return the smallest `j` with `dp[j] + dist[n - 1] <= hoursBefore * speed`, or -1.

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
