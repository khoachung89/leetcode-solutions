# 3134. Find the Median of the Uniqueness Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/find-the-median-of-the-uniqueness-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take every subarray, count its distinct values, sort those counts, and return the median (the lower middle one when the count is even).

## Idea

There are about n^2 / 2 subarrays, far too many to list. But the question "how many subarrays have at most `k` distinct values?" has a classic sliding-window answer in O(n), and that count only grows with `k`. The median is the smallest `k` whose count reaches the median's rank, so binary search on `k`.

## Steps

1. Let `total = n(n + 1) / 2` and `need = (total + 1) / 2`, the rank of the lower median.
2. `atMost(k)`: slide a window, shrinking from the left while it holds more than `k` distinct values, and add the window length at each right end.
3. Binary search `k` in `[1, distinct values of nums]` for the smallest `k` with `atMost(k) >= need`.
4. Counts reach about 5 * 10^9, so use 64-bit integers in C#.

## Complexity

- **Time:** O(n log n): O(log n) window passes of O(n).
- **Space:** O(n) for the window's counts.
