# 81. Search in Rotated Sorted Array II

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/search-in-rotated-sorted-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A non-decreasing array (duplicates allowed) has been rotated at an unknown point, e.g. `[4, 5, 6, 6, 7, 0, 1, 2, 4, 4]`. Report whether a target value occurs in it.

## Idea

This is [33. Search in Rotated Sorted Array](../0033-search-in-rotated-sorted-array/solution.md) with duplicates. In a rotated array, cutting at `mid` leaves at least one half sorted, and we can tell which by comparing the ends:

- `nums[lo] <= nums[mid]`: the left half `nums[lo..mid]` is sorted. If the target lies in `[nums[lo], nums[mid])`, search left; otherwise search right.
- otherwise the right half `nums[mid..hi]` is sorted, with the mirror test.

Duplicates break that test in one case: `nums[lo] == nums[mid] == nums[hi]`, as in `[1, 1, 1, 3, 1]`. Either half could hold the rotation point. Since `nums[mid]` is not the target, the equal end values are not the target either, so it is safe to drop both ends (`lo++`, `hi--`) and try again.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo <= hi`:
   - `mid = (lo + hi) // 2`; if `nums[mid] == target`, return `true`.
   - If `nums[lo] == nums[mid] == nums[hi]`: `lo++`, `hi--`.
   - Else if `nums[lo] <= nums[mid]` (left sorted): go left when `nums[lo] <= target < nums[mid]`, otherwise right.
   - Else (right sorted): go right when `nums[mid] < target <= nums[hi]`, otherwise left.
3. Return `false`.

## Complexity

- **Time:** O(log n) on average, but O(n) in the worst case (e.g. almost every value equal), because the duplicate case can shrink the range by only two per step. No algorithm can do better in the worst case: a single different value can hide anywhere among equal ones.
- **Space:** O(1).
