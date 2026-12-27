# 2409. Count Days Spent Together

**Difficulty:** Easy · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/count-days-spent-together/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two people each stay in the same city over an inclusive range of dates in one non-leap year, given as `"MM-DD"`. Count the days on which both are there.

## Idea

Turn each date into its day number within the year (days of the earlier months plus the day of the month). The shared stay is then the intersection of two integer ranges: from the later arrival to the earlier departure. Its length is `stop - start + 1`, or 0 if the ranges do not meet.

## Steps

1. Convert all four dates to day-of-year numbers using the fixed month lengths.
2. `start = max(arrivals)`, `stop = min(departures)`.
3. Return `max(0, stop - start + 1)`.

## Complexity

- **Time:** O(1), at most 12 months summed per date.
- **Space:** O(1).
