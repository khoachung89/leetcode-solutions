# 3478. Choose K Elements With Maximum Sum

**Difficulty:** Medium · **Tags:** Array, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every index `i`, look at the indices whose `nums1` value is strictly smaller than `nums1[i]` and pick at most `k` of their `nums2` values with the largest sum. Return that sum for every `i`.

## Idea

Sort indices by `nums1`. Walking in that order, the eligible set for an index is exactly the indices already passed, and we only need the sum of the `k` largest `nums2` values among them. A min-heap of size `k` keeps those values and their running sum: push a value, and if the heap grows past `k`, pop the smallest. Indices with equal `nums1` must not see each other, so answer a whole group of equal keys first, then add the group to the heap.

## Steps

1. Sort the indices by `nums1`.
2. For each group of equal `nums1` values: give every index of the group the current sum.
3. Then push each `nums2` value of the group into the min-heap, adding it to the sum, and pop (subtracting) while the heap holds more than `k` values.

## Complexity

- **Time:** O(n log n) for the sort and heap operations.
- **Space:** O(n).
