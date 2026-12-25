# 3350. Adjacent Increasing Subarrays Detection II

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the largest `k` for which the array has two back-to-back strictly increasing subarrays of length `k`.

## Idea

Using the same run decomposition as part I, the best `k` is either half of one run (both pieces inside it, `floor(len / 2)`) or the shorter of two consecutive runs (one piece at the end of the first run, one at the start of the next). The maximum of these over the array is the answer, so no binary search on `k` is needed.

## Steps

1. Keep `prev` and `cur` run lengths as in part I.
2. After updating them at each element, set `best = max(best, cur / 2, min(prev, cur))`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
