# 2542. Maximum Subsequence Score

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-subsequence-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of equal length are given. Choose exactly `k` indices; their score is the sum of the chosen `nums1` values times the smallest chosen `nums2` value. Return the best possible score.

## Idea

Fix which index supplies the minimum of `nums2`. If we visit indices in decreasing order of `nums2`, then at index `i` every index seen so far has `nums2 >= nums2[i]`, so taking `i` plus any `k - 1` earlier indices keeps `nums2[i]` as the minimum. For that minimum we want the largest possible `nums1` sum, i.e. the `k` largest `nums1` values among the visited indices. A min-heap of size `k` maintains exactly those: push the new value, and when the heap grows past `k`, pop the smallest.

It does not matter whether index `i` itself survives in the heap: if it was popped, the heap holds `k` indices whose `nums2` are all at least `nums2[i]`, and that same set was already scored earlier with a minimum at least as large.

## Steps

1. Sort the indices by `nums2` in decreasing order.
2. For each index `i`: push `nums1[i]` and add it to `total`; if the heap holds more than `k` values, pop the smallest and subtract it.
3. When the heap holds exactly `k` values, update `best = max(best, total * nums2[i])`.
4. Return `best` as a 64-bit integer.

## Complexity

- **Time:** O(n log n) for the sort and the heap.
- **Space:** O(n).
