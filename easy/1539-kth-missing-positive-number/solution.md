# 1539. Kth Missing Positive Number

**Difficulty:** Easy · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/kth-missing-positive-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a strictly increasing array of positive integers, find the `k`-th positive integer that does not appear in it.

## Idea

If nothing were missing, index `i` would hold `i + 1`. So `arr[i] - (i + 1)` is exactly how many positive numbers are missing below `arr[i]`, and that count never decreases along the array. Binary search finds the first index `lo` whose missing count reaches `k`. Then exactly `lo` array values are smaller than the answer, so the answer is `k + lo` (the `k`-th missing number, pushed up by the `lo` present numbers below it). If no index qualifies, `lo` is the array length and the same formula holds.

## Steps

1. Search `lo` in `[0, n]`: the first index with `arr[i] - i - 1 >= k` (or `n` if none).
2. Return `lo + k`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
