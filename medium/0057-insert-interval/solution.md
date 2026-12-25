# 57. Insert Interval

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/insert-interval/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You get a list of non-overlapping intervals already sorted by start, and one extra interval. Add the extra interval and merge where needed so that the list is again sorted and free of overlaps.

## Idea

Because the list is sorted and has no overlaps, it splits into three consecutive blocks relative to the new interval `[start, end]`:

1. Intervals that finish before `start`: untouched, and they come first.
2. Intervals that overlap `[start, end]` (touching counts): they all melt into one interval with the smallest start and the largest end of the group.
3. Intervals that begin after `end`: untouched, and they come last.

Walking the list once and switching phase at the right moments builds the answer directly. No sorting is needed. This is the single-interval case of [56. Merge Intervals](../0056-merge-intervals/solution.md).

## Steps

1. Copy intervals while `interval.end < start`.
2. While `interval.start <= end`, widen the new interval: `start = min(start, interval.start)`, `end = max(end, interval.end)`.
3. Append `[start, end]`.
4. Copy every remaining interval.

The test in step 2 is safe because every interval reaching it already ends at or after `start`, so `interval.start <= end` is exactly the overlap condition.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the output.
