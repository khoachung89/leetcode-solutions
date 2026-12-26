# 1093. Statistics from a Large Sample

**Difficulty:** Medium · **Tags:** Array, Math, Probability and Statistics · [Problem on LeetCode](https://leetcode.com/problems/statistics-from-a-large-sample/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sample of integers in `0..255` is given only as a table of how often each value occurs. Return its minimum, maximum, mean, median and mode (the mode is unique) as floating-point numbers.

## Idea

The sample can hold up to a billion numbers, so never expand it. Every statistic can be read from the 256 counters: the first and last non-zero counters give min and max, `sum(k * count[k]) / total` gives the mean, the largest counter gives the mode. For the median, walk the counters with a running total: the value at sorted position `i` is the first `k` whose running total exceeds `i`. The median is the average of the values at positions `(total - 1) / 2` and `total / 2` (integer division), which are the same position when `total` is odd.

## Steps

1. One pass over the counters: min, max, total, weighted sum (64-bit), mode.
2. `valueAt(i)`: walk the counters accumulating counts; return the first `k` where the accumulated count is greater than `i`.
3. `median = (valueAt((total - 1) / 2) + valueAt(total / 2)) / 2`.
4. Return `[min, max, sum / total, median, mode]`.

## Complexity

- **Time:** O(256), independent of the sample size.
- **Space:** O(1).
