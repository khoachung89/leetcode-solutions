# 1870. Minimum Speed to Arrive on Time

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-speed-to-arrive-on-time/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A trip is a sequence of train rides of given lengths, all ridden at one integer speed. Every train after the first only leaves on a whole hour, so you wait after each ride except the last. Find the smallest speed that finishes within a given (possibly fractional) number of hours, or -1 if no speed up to 10^7 does.

## Idea

The total time only goes down (or stays) as the speed rises, so "is speed `v` fast enough?" is false for small `v` and true from some point on. That monotone yes/no question is exactly what a binary search over `v` in `[1, 10^7]` answers in about 24 checks, each check one pass over the rides.

The check rounds every ride but the last up to a whole hour and adds the last ride's exact time. To avoid floating-point surprises, the hour limit (at most two decimals) is turned into an integer number of hundredths, and the last ride's fraction is compared by cross-multiplying: `last / v <= rem / 100` becomes `last * 100 <= rem * v`.

## Steps

1. `limit = round(hour * 100)`.
2. `onTime(v)`: add `ceil(d / v)` over all rides but the last, stopping early once it reaches the limit; then check the last ride against the hundredths left.
3. If `onTime(10^7)` is false, return -1.
4. Binary search for the smallest `v` with `onTime(v)` true.

## Complexity

- **Time:** O(n log M), with M = 10^7.
- **Space:** O(1).
