# 3733. Minimum Time to Complete All Deliveries

**Difficulty:** Medium · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two drones need `d1` and `d2` one-hour deliveries; drone `i` cannot work in hours that are multiples of `r_i`, and at most one delivery happens per hour. Find the smallest number of hours that completes everything.

## Idea

If `T` hours suffice, so do more, so binary search on `T`. In hours `1..T`, drone `i` is usable in `T - floor(T / r_i)` hours, and some drone is usable in every hour except the common multiples of `r1` and `r2`, that is `T - floor(T / lcm)` hours. Assigning hours to drones is a bipartite matching, and by Hall's theorem it succeeds exactly when each drone has enough usable hours and the hours usable by at least one drone cover `d1 + d2`.

## Steps

1. Compute `lcm(r1, r2)`.
2. Binary search `T` in `[1, 2 * (d1 + d2)]` (with `r >= 2` each drone works at least half the hours).
3. `T` is feasible when `T - T/r1 >= d1`, `T - T/r2 >= d2` and `T - T/lcm >= d1 + d2`.

## Complexity

- **Time:** O(log(d1 + d2)).
- **Space:** O(1).
