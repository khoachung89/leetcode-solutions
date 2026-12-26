# 540. Single Element in a Sorted Array

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/single-element-in-a-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted array holds every value exactly twice except one value that appears once. Find that value in O(log n) time and O(1) extra space.

## Idea

XOR of all elements would find it, but in O(n). To get O(log n) we need a yes/no property that flips exactly once along the array.

Look at the pairs. **Left of the single element**, each pair occupies indices `(2j, 2j + 1)`: an even index is always the first of a pair, so `nums[2j] == nums[2j + 1]`. **From the single element on**, everything is shifted by one, so at an even index `nums[2j] != nums[2j + 1]`.

So, over even indices only, the test "`nums[i] == nums[i + 1]`" is true, true, ..., then false from the single element onwards. That is a monotone predicate, and binary search finds the first even index where it fails: that index holds the answer.

## Steps

1. `lo = 0`, `hi = n - 1` (both even, since n is odd).
2. While `lo < hi`: take `mid`, round it down to even.
   - If `nums[mid] == nums[mid + 1]`, the single element is to the right: `lo = mid + 2`.
   - Otherwise it is at `mid` or to the left: `hi = mid`.
3. Return `nums[lo]`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
