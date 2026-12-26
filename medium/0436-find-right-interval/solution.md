# 436. Find Right Interval

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-right-interval/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every interval has a distinct start. For each interval, find the interval with the smallest start that is at least this interval's end (it may be the interval itself), and return its index, or `-1` if none exists.

## Idea

For each interval we ask "the first start that is >= my end", which is a lower-bound query on the sorted starts. Sort the starts once, remembering each start's original index, and answer every query with a binary search.

## Steps

1. Build the list of interval indices sorted by start.
2. For each interval, binary search for the first sorted position whose start is >= its end.
3. Record that position's original index, or -1 if the search ran past the end.

## Complexity

- **Time:** O(n log n): one sort and n binary searches.
- **Space:** O(n) for the sorted order.
