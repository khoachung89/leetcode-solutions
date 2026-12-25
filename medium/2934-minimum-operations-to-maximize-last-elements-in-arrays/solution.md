# 2934. Minimum Operations to Maximize Last Elements in Arrays

**Difficulty:** Medium · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of the same length are given. One operation swaps `nums1[i]` with `nums2[i]` at some index `i`. Find the fewest operations after which the last element of each array is the maximum of that array, or return `-1` if that cannot happen.

## Idea

Swapping at an index only matters once (swapping twice undoes it), so every index is either swapped or not. The last index decides the two targets: either it stays, so the targets are `a = nums1[n-1]`, `b = nums2[n-1]`, or it is swapped (one operation), so the targets are mirrored.

With the targets fixed, every other index is independent. If `nums1[i] <= a` and `nums2[i] <= b`, leave it. Otherwise, if the swapped values fit (`nums2[i] <= a` and `nums1[i] <= b`), swap it and pay one. If neither fits, this choice of targets is impossible. Take the cheaper of the two cases.

If the "keep" case is impossible, so is the "swap" case: the conditions are the same pair of inequalities with the roles of "fine" and "needs a swap" exchanged, so an index that fits neither way fails both.

## Steps

1. `count(a, b)`: walk indexes `0..n-2`; leave, swap (+1) or return `-1` as above.
2. `keep = count(nums1[n-1], nums2[n-1])`, `swap = count(nums2[n-1], nums1[n-1])`.
3. If `keep == -1` return `-1`; otherwise return `min(keep, swap + 1)`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
