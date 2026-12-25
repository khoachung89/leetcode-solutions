# 3689. Maximum Total Subarray Value I

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-total-subarray-value-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A subarray is worth its maximum minus its minimum. Pick exactly `k` subarrays, where the same subarray may be picked again, and make the total worth as large as possible.

## Idea

No subarray can be worth more than `max(nums) - min(nums)`, because its own max is at most the global max and its own min at least the global min. The whole array reaches that bound, and repeats are allowed, so picking the whole array `k` times is optimal.

## Steps

1. Find the global maximum and minimum in one pass.
2. Return `k * (max - min)` (as a 64-bit value).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
