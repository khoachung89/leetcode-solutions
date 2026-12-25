# 3371. Identify the Largest Outlier in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/identify-the-largest-outlier-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All but two entries of the array are "special" numbers; one of the remaining two equals the sum of the special numbers and the other is an outlier. Return the largest value that can play the outlier.

## Idea

If `x` is the outlier, the rest of the array is the special numbers plus their sum, so it adds up to twice the sum element: `total - x = 2s`. Thus for each candidate `x` the sum element is forced, `s = (total - x) / 2`, and we only need to know whether some other entry equals `s`. A value-count map answers that in O(1); when `s == x` we need two copies of that value, since the outlier and the sum element are different indices.

## Steps

1. Compute `total` and a count of every value.
2. For each distinct value `x`: skip it if `total - x` is odd; otherwise let `s = (total - x) / 2`.
3. `x` can be the outlier if `s` occurs at least once (twice when `s == x`).
4. Return the largest such `x`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the counts.
