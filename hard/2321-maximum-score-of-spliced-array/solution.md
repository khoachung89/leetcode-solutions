# 2321. Maximum Score Of Spliced Array

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-score-of-spliced-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of equal length are given. You may pick one index range and swap that range between the arrays (or swap nothing). The score is the larger of the two array sums afterwards; return the largest score you can reach.

## Idea

Suppose we want `nums1` to end up with the larger sum. Swapping the range `[l, r]` changes its sum by `sum(nums2[i] - nums1[i])` over that range. So we need the maximum-sum subarray of the difference array `nums2 - nums1`, with the empty range (gain 0) allowed: that is Kadane's algorithm. Do the same with the roles swapped and take the better of the two totals.

We never need to look at both arrays at once: the score is a maximum, and for each target array the best swap for it is found independently.

## Steps

1. `gain(a, b)` = Kadane over `b[i] - a[i]`, never going below 0.
2. Answer = `max(sum(nums1) + gain(nums1, nums2), sum(nums2) + gain(nums2, nums1))`.

## Complexity

- **Time:** O(n), a few linear passes.
- **Space:** O(1).
