# 2918. Minimum Equal Sum of Two Arrays After Replacing Zeros

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of non-negative integers contain some zeros. Each zero must be replaced by a positive integer so that both arrays end up with the same sum. Return the smallest such common sum, or `-1` if it cannot be done.

## Idea

Each zero is worth at least 1, so the smallest sum an array can reach is `sum + (number of zeros)`. An array with at least one zero can reach any sum from that minimum upward (pour the extra into one zero). An array with no zeros is stuck at its sum. So the answer is the larger of the two minimums, unless the array with the smaller minimum has no zeros to grow with, in which case it is impossible.

## Steps

1. For each array compute `low = sum + zeros` and remember the zero count.
2. If an array has no zeros and its `low` is strictly below the other's `low`, return `-1`.
3. Otherwise return `max(low1, low2)`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1).
