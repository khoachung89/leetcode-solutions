# 34. Find First and Last Position of Element in Sorted Array

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a non-decreasing array, return the first and last index at which a target value appears, or `[-1, -1]` if it does not appear. It must run in O(log n).

## Idea

Finding one copy and then walking left and right is O(n) when the array is full of copies. Instead, run binary search for **boundaries**. One helper is enough: `lower_bound(x)` returns the first index whose value is `>= x`.

- The first copy of `target` is at `lower_bound(target)`.
- The last copy is one before the first value that is bigger than `target`, which is `lower_bound(target + 1) - 1` for integers.

## Steps

1. Write `lower_bound(x)` on the half-open range `[0, n)`: if `nums[mid] < x` move `lo = mid + 1`, else `hi = mid`.
2. `first = lower_bound(target)`. If `first == n` or `nums[first] != target`, the target is absent: return `[-1, -1]`.
3. Otherwise return `[first, lower_bound(target + 1) - 1]`.

In C#, `target + 1` is computed as a `long` so that a target of `int.MaxValue` does not overflow.

## Complexity

- **Time:** O(log n), two binary searches.
- **Space:** O(1).
