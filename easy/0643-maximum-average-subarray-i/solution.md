# 643. Maximum Average Subarray I

**Difficulty:** Easy · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/maximum-average-subarray-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all contiguous blocks of exactly `k` elements, return the largest average.

## Idea

All blocks have the same length, so the largest average belongs to the largest sum. Neighbouring windows share `k - 1` elements: moving the window one step right adds one element and removes one, so each new sum costs O(1) instead of O(k).

## Steps

1. Sum the first `k` elements; that is the current window and the best so far.
2. For `i` from `k` to `n - 1`: add `nums[i]`, subtract `nums[i - k]`, update the best.
3. Return `best / k` (divide once at the end, in floating point).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
