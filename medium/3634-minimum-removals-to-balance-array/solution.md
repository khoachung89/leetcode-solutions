# 3634. Minimum Removals to Balance Array

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-removals-to-balance-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array is balanced when its maximum is at most `k` times its minimum. Return the fewest elements to delete so the rest is balanced.

## Idea

Maximising the number of kept elements is the same thing. After sorting, an optimal kept set can be taken to be a contiguous block: if we keep values between some minimum `a` and maximum `b`, keeping every value in between costs nothing. So the question is the longest window `[l, r)` of the sorted array with `a[r-1] <= k * a[l]`. As `l` moves right the allowed right end never moves left, so two pointers find every window in linear time.

## Steps

1. Sort the array.
2. For each `l`, advance `r` while `a[r] <= k * a[l]` (use 64-bit products).
3. Track the largest window `r - l`; return `n - best`.

## Complexity

- **Time:** O(n log n) for the sort; the window pass is O(n).
- **Space:** O(n) for the sorted copy.
