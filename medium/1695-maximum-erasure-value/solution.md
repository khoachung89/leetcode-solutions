# 1695. Maximum Erasure Value

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-erasure-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all contiguous subarrays with no repeated value, return the largest sum. (The values are positive.)

## Idea

This is the "longest substring without repeating characters" window, scoring the window by its sum instead of its length. Grow the window on the right; when the new value is already inside, shrink from the left until that earlier copy leaves. Because the window is always duplicate-free and every value is positive, the best window ending at each right end is the longest one, which is exactly what this keeps.

## Steps

1. Keep a set of the values in the window, its left end and its running sum.
2. For each new value `x`: while `x` is in the set, remove `nums[left]` from the set and the sum, and advance `left`.
3. Add `x`, update the sum and the best answer.

## Complexity

- **Time:** O(n): each element enters and leaves the window at most once.
- **Space:** O(n) for the set.
