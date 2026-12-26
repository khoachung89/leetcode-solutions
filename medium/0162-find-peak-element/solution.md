# 162. Find Peak Element

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-peak-element/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the index of any element that is strictly greater than its neighbours, treating the positions just outside the array as minus infinity. Neighbouring values are never equal, and the answer must take O(log n) time.

## Idea

The array is not sorted, but we only need *some* peak, and the slope tells us where one must be. If `nums[mid] < nums[mid + 1]` we are walking uphill: keep walking right and the values either keep rising until the end (where the outside is minus infinity, so the last element is a peak) or they turn down at some point, which is a peak. Either way a peak lies in `mid+1..hi`. If instead `nums[mid] > nums[mid + 1]`, the same argument mirrored says a peak lies in `lo..mid`. Each step keeps a half that is guaranteed to contain a peak.

## Steps

1. `lo = 0`, `hi = n - 1`.
2. While `lo < hi`: take `mid`; if `nums[mid] < nums[mid + 1]` set `lo = mid + 1`, else `hi = mid`.
3. Return `lo`.

`mid + 1` is always valid because `mid < hi` inside the loop.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
