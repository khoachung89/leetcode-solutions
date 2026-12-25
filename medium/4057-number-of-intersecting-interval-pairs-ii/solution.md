# 4057. Number of Intersecting Interval Pairs II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same task as part I (count pairs of closed intervals that share a point, touching counts), but with up to 10^5 intervals, so checking every pair is too slow.

## Idea
Count the opposite. Two closed intervals fail to meet only when one of them ends strictly before the other starts. For such a pair exactly one interval ends first, so each disjoint pair is counted once if every interval counts the intervals whose start is greater than its own end. An interval never counts itself, because its start is not above its own end.

With all starts sorted, "how many starts are greater than `e`" is one binary search. The answer is all pairs `n(n-1)/2` minus the disjoint ones, which needs 64-bit arithmetic.

## Steps
1. Sort the start points.
2. For each interval with end `e`, add `n - upper_bound(starts, e)` to `disjoint`.
3. Return `n(n-1)/2 - disjoint`.

## Complexity
- **Time:** O(n log n).
- **Space:** O(n) for the sorted starts.
