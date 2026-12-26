# 209. Minimum Size Subarray Sum

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-size-subarray-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of positive integers and a target, find the length of the shortest contiguous block whose sum is at least the target, or `0` if no block reaches it.

## Idea

All numbers are positive, so extending a window can only raise its sum and dropping its first element can only lower it. That monotonic behaviour lets two pointers do the work: move the right end forward to grow the sum, and whenever the sum reaches the target, record the length and pull the left end forward as far as the sum still allows. Each pointer only moves forward, so the scan is linear.

## Steps

1. Keep `left = 0`, a running `window` sum and `best = n + 1`.
2. For each `right`, add `nums[right]` to the window.
3. While `window >= target`: update `best` with `right - left + 1`, subtract `nums[left]` and advance `left`.
4. Return `best` if it was updated, else `0`.

## Complexity

- **Time:** O(n), each index enters and leaves the window at most once.
- **Space:** O(1).
