# 88. Merge Sorted Array

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/merge-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays are sorted in non-decreasing order. The first one holds `m` real values followed by `n` empty slots; the second holds `n` values. Combine them into the first array so that all `m + n` values end up sorted, without returning anything.

## Idea

Merging from the front would overwrite values of `nums1` that we still need. The free space is at the *back* of `nums1`, so merge from the back instead: the largest remaining value of either array goes into the last free slot. The write position always stays at or ahead of the read position in `nums1`, so nothing unread is ever overwritten.

## Steps

1. `i = m - 1` (last real value of `nums1`), `j = n - 1` (last value of `nums2`), `write = m + n - 1`.
2. While `j >= 0`:
   - If `i >= 0` and `nums1[i] > nums2[j]`, copy `nums1[i]` to `write` and move `i` left.
   - Otherwise copy `nums2[j]` to `write` and move `j` left.
   - Move `write` left.
3. Once `nums2` is used up, the values left in `nums1[0..i]` are already in their final places, so stop.

## Complexity

- **Time:** O(m + n), every value is written at most once.
- **Space:** O(1) extra.
