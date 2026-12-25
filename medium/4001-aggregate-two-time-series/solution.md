# 4001. Aggregate Two Time Series

**Difficulty:** Medium · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/aggregate-two-time-series/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two series of `[timestamp, value]` pairs, each sorted by timestamp, are to be added together at every timestamp that occurs in either one. A series that has no entry at some timestamp contributes the value of its next later entry, or 0 when it has none.

## Idea

This is the merge step of merge sort. Walk both series with one pointer each, always on the first entry whose timestamp is not smaller than the timestamp being produced. That entry is exactly the one a missing timestamp borrows from, so the current values under the two pointers (0 past the end) are the two terms of the sum.

## Steps

1. Put `i` and `j` at the start of `series1` and `series2`.
2. While either pointer is inside its series:
   - the current timestamp `t` is the smaller of the two timestamps under the pointers (ignoring a finished series);
   - add `[t, value1 + value2]` with 0 for a finished series;
   - advance every pointer whose timestamp equals `t`.
3. Return the collected pairs; they come out in increasing timestamp order.

## Complexity

- **Time:** O(n1 + n2), each entry is passed once.
- **Space:** O(n1 + n2) for the output.
