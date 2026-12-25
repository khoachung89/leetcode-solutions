# 2302. Count Subarrays With Score Less Than K

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The score of a non-empty contiguous piece of a positive-integer array is its sum multiplied by its length. Count how many pieces have a score strictly below `k`.

## Idea

All values are positive, so making a subarray longer raises both its sum and its length: the score only grows. That monotonicity means that for a fixed right end, the valid left ends form a suffix `[left, right]`, and when the right end moves forward the smallest valid `left` never moves back. This is exactly a sliding window: grow on the right, shrink on the left while the score is too big, and count `right - left + 1` subarrays ending at `right`.

## Steps

1. Keep `left = 0`, the running window sum `total`, and `count = 0`.
2. For each `right`, add `nums[right]` to `total`.
3. While the window is non-empty and `total * (right - left + 1) >= k`, remove `nums[left]` and move `left` forward.
4. Add `right - left + 1` to `count` (it is 0 when even the single element fails).
5. Return `count`.

The score can reach about 10^15, so use 64-bit integers (doubles are still exact in JavaScript at that size).

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1).
