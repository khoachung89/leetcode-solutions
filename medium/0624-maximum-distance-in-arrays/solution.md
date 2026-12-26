# 624. Maximum Distance in Arrays

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-distance-in-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given several arrays, each sorted in ascending order, pick two numbers from two **different** arrays so that their absolute difference is as large as possible, and return that difference.

## Idea

Since each array is sorted, only its first (smallest) and last (largest) elements can matter. The tempting shortcut, global max minus global min, fails when both come from the same array.

Process the arrays in order and pair each one only with the ones before it. Keep the smallest first element `lo` and the largest last element `hi` among earlier arrays. For the current array, the best it can do is `last - lo` or `hi - first`. Because the current array is compared only with earlier ones, the two ends always come from different arrays, and every pair of arrays is covered (the later one sees the earlier one's ends).

## Steps

1. Set `lo` and `hi` to the first array's ends, and `best = 0`.
2. For each later array with ends `first` and `last`: `best = max(best, last - lo, hi - first)`.
3. Then update `lo = min(lo, first)` and `hi = max(hi, last)`.
4. Return `best`.

## Complexity

- **Time:** O(m) for m arrays; only the two ends of each array are read.
- **Space:** O(1).
