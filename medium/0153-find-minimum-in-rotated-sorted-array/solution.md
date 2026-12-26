# 153. Find Minimum in Rotated Sorted Array

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An increasing array of distinct values was rotated by an unknown amount (some prefix moved to the end). Return its smallest value in O(log n) time.

## Idea

A rotated array is two increasing runs, and the minimum is the first element of the second run, the point where the values drop. Compare the middle element with the **right end** of the current range:

- `nums[mid] > nums[hi]`: the values must drop somewhere after `mid`, so the minimum is in `mid+1..hi`.
- otherwise `mid..hi` is increasing, so nothing after `mid` can beat `nums[mid]`; keep `lo..mid`.

Comparing with the right end (not the left) also works when the range is not rotated at all, so no special case is needed.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo < hi`: take `mid`; if `nums[mid] > nums[hi]` set `lo = mid + 1`, else `hi = mid`.
3. Return `nums[lo]`.

## Complexity

- **Time:** O(log n), the range halves each step.
- **Space:** O(1).
