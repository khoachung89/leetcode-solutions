# 35. Search Insert Position

**Difficulty:** Easy · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/search-insert-position/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a sorted array of distinct numbers, return the index of a target value, or the index where it would have to be inserted to keep the array sorted. The search must be logarithmic.

## Idea

Both answers are the same thing: the **first index whose value is at least `target`** (often called the *lower bound*). If the target exists, that index holds it; if not, that is exactly where it belongs. If every value is smaller, the answer is `len(nums)`.

Binary search finds this boundary because the array splits into a "too small" part followed by a "big enough" part.

## Steps

1. Search the half-open range `[lo, hi) = [0, len(nums))`.
2. While `lo < hi`, look at `mid`:
   - If `nums[mid] < target`, the boundary is to the right: `lo = mid + 1`.
   - Otherwise `mid` might be the boundary: `hi = mid`.
3. When the range is empty, `lo` is the answer.

Using `hi = len(nums)` (not `len(nums) - 1`) lets the answer be "after the last element" without a special case.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
