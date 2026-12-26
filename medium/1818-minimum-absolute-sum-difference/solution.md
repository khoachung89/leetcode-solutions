# 1818. Minimum Absolute Sum Difference

**Difficulty:** Medium · **Tags:** Array, Binary Search, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/minimum-absolute-sum-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two arrays of equal length are compared position by position with the absolute difference, and the differences are summed. You may overwrite at most one element of the first array with any value that already occurs in the first array. Return the smallest possible sum, modulo 10^9 + 7.

## Idea
Only one position changes, so the new sum is `total - gain`, where the gain at position `i` is `|a[i] - b[i]|` minus the best new difference at `i`. The best new difference is the distance from `b[i]` to the closest value in the first array, which a binary search on a sorted copy finds (check the insertion point and its left neighbour). Take the largest gain over all positions. Apply the modulo only at the very end, since the comparison of gains must use real values.

## Steps
1. Sort a copy of `nums1`.
2. For each `i`: add `d = |nums1[i] - nums2[i]|` to `total`.
3. Binary search `nums2[i]` in the sorted copy; for the element at the insertion point and the one before it, update `bestGain = max(bestGain, d - |candidate - nums2[i]|)`.
4. Return `(total - bestGain) mod 10^9 + 7`.

## Complexity
- **Time:** O(n log n) for sorting and n binary searches.
- **Space:** O(n) for the sorted copy.
