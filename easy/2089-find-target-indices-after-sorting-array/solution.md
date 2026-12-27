# 2089. Find Target Indices After Sorting Array

**Difficulty:** Easy · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-target-indices-after-sorting-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Imagine the array sorted in non-decreasing order; list, in increasing order, the positions where the target value would end up.

## Idea

No need to sort. In the sorted array every value smaller than the target comes first, then all copies of the target. If `less` values are smaller and `equal` values equal the target, the answer is exactly the indices `less, less + 1, ..., less + equal - 1`.

## Steps

1. Count `less` (values below the target) and `equal` (values equal to it) in one pass.
2. Return the range `[less, less + equal)`.

## Complexity

- **Time:** O(n), one pass (sorting plus binary search would be O(n log n)).
- **Space:** O(1) besides the output.
