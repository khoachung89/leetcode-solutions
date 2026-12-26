# 713. Subarray Product Less Than K

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/subarray-product-less-than-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given an array of positive integers and a bound `k`, count the contiguous subarrays whose product is strictly smaller than `k`.

## Idea

All numbers are positive, so extending a subarray never lowers its product and shrinking it never raises it. That monotonic behaviour is exactly what a sliding window needs. For each right end, keep the leftmost start `left` such that the product of `nums[left..right]` is below `k`. Then every start from `left` to `right` also works (a shorter window has a smaller product), which gives `right - left + 1` new subarrays at once. If `k <= 1`, no product of positive integers can be below it, so the answer is 0.

## Steps

1. If `k <= 1`, return 0.
2. Keep `prod = 1`, `left = 0`, `count = 0`.
3. For each `right`, multiply `nums[right]` into `prod`.
4. While `prod >= k`, divide out `nums[left]` and move `left` forward.
5. Add `right - left + 1` to `count`.

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1).
