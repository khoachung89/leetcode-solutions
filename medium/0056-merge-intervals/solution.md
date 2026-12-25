# 56. Merge Intervals

**Difficulty:** Medium · **Tags:** Array, Sorting, Quicksort · [Problem on LeetCode](https://leetcode.com/problems/merge-intervals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a list of closed intervals `[start, end]` in any order, combine every group of intervals that overlap (sharing even a single endpoint counts) and return the resulting non-overlapping intervals.

## Idea

Once the intervals are sorted by start, any interval that overlaps an earlier group must overlap the **last** group built so far: all earlier groups end before that group starts, which is no later than the current start. So a single sweep is enough. For each interval, either it starts at or before the end of the last merged interval (stretch that end if needed) or it starts after it (it opens a new group).

## Steps

1. Sort the intervals by their start.
2. For each `[start, end]`:
   - If the result is not empty and `start <= last.end`, set `last.end = max(last.end, end)`.
   - Otherwise append `[start, end]` as a new interval.
3. Return the result. It comes out sorted by start.

Taking the `max` matters when one interval lies completely inside another, such as `[1, 10]` followed by `[2, 3]`.

## Complexity

- **Time:** O(n log n) for the sort; the sweep is O(n).
- **Space:** O(n) for the output (plus whatever the sort uses).
