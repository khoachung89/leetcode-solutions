# 33. Search in Rotated Sorted Array

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted array of distinct numbers has been rotated at some unknown point (for example `0 1 2 4 5 6 7` became `4 5 6 7 0 1 2`). Find the index of a target value in O(log n) time, or return `-1`.

## Idea

Cut a rotated array anywhere and **at least one of the two halves is fully sorted**: the rotation point can only be on one side. For a sorted half we can tell instantly whether the target lies inside it by checking its two ends. So each step we decide which half to keep, exactly like ordinary binary search.

How to know which half is sorted: if `nums[lo] <= nums[mid]`, the left half `lo..mid` has no break in it; otherwise the right half `mid..hi` is the sorted one.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo <= hi`, take `mid`:
   - If `nums[mid] == target`, return `mid`.
   - If the left half is sorted (`nums[lo] <= nums[mid]`): keep the left half when `nums[lo] <= target < nums[mid]`, otherwise keep the right half.
   - Else the right half is sorted: keep the right half when `nums[mid] < target <= nums[hi]`, otherwise keep the left half.
3. Return `-1` if the range becomes empty.

The `<=` in `nums[lo] <= nums[mid]` matters when `lo == mid` (two elements left), e.g. `[3, 1]`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
