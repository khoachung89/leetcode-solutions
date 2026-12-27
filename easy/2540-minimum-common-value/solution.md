# 2540. Minimum Common Value

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-common-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays, each sorted in non-decreasing order, are given. Return the smallest value that appears in both, or `-1` when they share nothing.

## Idea

Walk both arrays at once, like the merge step of merge sort. If the two current values differ, the smaller one cannot appear in the other array any more (everything ahead there is at least as big), so advance its pointer. The first time the values are equal, that value is the smallest shared one.

## Steps

1. Set `i = j = 0`.
2. While both pointers are inside their arrays: return the value if `nums1[i] == nums2[j]`; otherwise advance the pointer with the smaller value.
3. Return `-1`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(1).
