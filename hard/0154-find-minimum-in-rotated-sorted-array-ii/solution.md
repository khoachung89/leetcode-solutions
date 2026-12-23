# 154. Find Minimum in Rotated Sorted Array II

**Difficulty:** Hard · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same as problem 153 (smallest value of a rotated non-decreasing array), but values may now repeat.

## Idea

Keep the binary search of problem 153, which compares `nums[mid]` with `nums[hi]`. The two strict cases still decide a side. The new case is `nums[mid] == nums[hi]`: with duplicates the drop could be on either side (`[1, 0, 1, 1, 1]` versus `[1, 1, 1, 0, 1]`), so we cannot discard half. We can safely discard `hi` alone, because an equal value is still present at `mid`, so the minimum value survives. This costs one step instead of half the range, so the worst case (almost all values equal) is linear.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo < hi`, take `mid`:
   - `nums[mid] > nums[hi]`: `lo = mid + 1`.
   - `nums[mid] < nums[hi]`: `hi = mid`.
   - equal: `hi -= 1`.
3. Return `nums[lo]`.

## Complexity

- **Time:** O(log n) on average, O(n) in the worst case when many values are equal.
- **Space:** O(1).
