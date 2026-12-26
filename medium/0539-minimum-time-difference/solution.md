# 539. Minimum Time Difference

**Difficulty:** Medium · **Tags:** Array, Math, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given clock times written as `HH:MM` on a 24-hour clock, return the smallest number of minutes between any two of them, measuring around the clock (so `23:59` and `00:00` are 1 minute apart).

## Idea

Convert every time to minutes since midnight, a number in `[0, 1440)`. Once the values are sorted, the closest pair is always two **neighbours**, plus one extra candidate: the gap that wraps past midnight, from the largest value back to the smallest (`first + 1440 - last`).

Because there are only 1440 possible minutes, sorting can be replaced by a boolean bucket per minute: mark each time, then scan the buckets in order. Two shortcuts:

- If a minute is marked twice, the answer is 0.
- With more than 1440 times, some minute must repeat (pigeonhole), so the answer is 0 straight away.

## Steps

1. If there are more than 1440 times, return 0.
2. Mark each time's minute in a 1440-slot array; return 0 on a repeat.
3. Scan minutes 0..1439, tracking the first marked minute and the previous one; update the best gap with `m - prev`.
4. Return the minimum of the best gap and `first + 1440 - last`.

## Complexity

- **Time:** O(n + 1440), i.e. O(n) with a constant-size scan.
- **Space:** O(1440) = O(1) for the buckets.
