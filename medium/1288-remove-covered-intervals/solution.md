# 1288. Remove Covered Intervals

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/remove-covered-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given distinct half-open intervals, drop every interval that lies entirely inside some other interval, and return how many intervals are left.

## Idea

Sort by start ascending and, for equal starts, by end descending. Then any interval that could cover the current one has already been seen (its start is not larger, and on a tie it is the longer one). The current interval is covered exactly when some earlier interval reaches at least as far right, i.e. when its end is at most the largest end seen so far. So one pass with a running `maxEnd` counts the survivors.

The tie rule matters: with `[1, 2]` and `[1, 4]`, sorting `[1, 4]` first lets `[1, 2]` be recognised as covered; in the other order both would be counted.

## Steps

1. Sort by `(start, -end)`.
2. `kept = 0`, `maxEnd = -1`.
3. For each interval: if `end > maxEnd`, it is not covered: `kept += 1` and `maxEnd = end`. Otherwise skip it.
4. Return `kept`.

## Complexity

- **Time:** O(n log n) for the sort; the scan is O(n).
- **Space:** O(n) for the sorted copy (O(log n) or O(1) when sorting in place).
