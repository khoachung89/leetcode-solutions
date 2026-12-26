# 1798. Maximum Number of Consecutive Values You Can Make

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Using each coin at most once, sums `0, 1, 2, ...` can be formed. Return how many consecutive values starting from 0 can all be made.

## Idea

Suppose every value in `[0, reach)` can already be made. A new coin `c` with `c <= reach` extends that to `[0, reach + c)`: the old sums cover the low part, and adding `c` to each of them covers `[c, c + reach)`, which touches or overlaps the old range. If `c > reach`, the value `reach` stays out of reach, and so does it for every larger coin, so we stop.

Processing coins from smallest to largest gives each coin its best chance to extend the range, so after sorting a single pass suffices.

## Steps

1. Sort the coins.
2. `reach = 1` (only 0 is makeable before any coin).
3. For each coin `c`: stop if `c > reach`, otherwise `reach += c`.
4. Return `reach`, the count of values `0 .. reach - 1`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
