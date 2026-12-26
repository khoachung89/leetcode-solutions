# 2187. Minimum Time to Complete Trips

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-complete-trips/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each bus needs a fixed time per trip and buses run in parallel, back to back. Find the smallest time by which the buses together have finished at least a given number of trips.

## Idea

By time `t`, bus `i` has finished `t // time[i]` trips. The total is non-decreasing in `t`, so "enough trips by time `t`" is false up to some point and true afterwards: binary search on the answer.

Bounds: `lo = 1`; `hi = min(time) * totalTrips`, since the fastest bus alone finishes everything by then. While counting trips, stop as soon as the count reaches `totalTrips`, which keeps the sum small (no overflow) and saves time.

## Steps

1. `lo = 1`, `hi = min(time) * totalTrips`.
2. While `lo < hi`: `mid = (lo + hi) // 2`; if the buses finish at least `totalTrips` trips by `mid`, `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

## Complexity

- **Time:** O(n log(min(time) · totalTrips)), about 47 rounds of O(n).
- **Space:** O(1).
