# 3356. Zero Array Transformation II

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/zero-array-transformation-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each query `[l, r, val]` lets you lower every index in `[l, r]` by any amount up to `val`, independently. Find the smallest `k` such that the first `k` queries can turn the array into all zeros, or `-1` if even all of them cannot.

## Idea

With the first `k` queries, index `i` can drop by up to the sum of `val` over those queries that contain it, so the array is fixable when every index's available total reaches `nums[i]`. That total only grows as `k` grows, so we can sweep indexes from left to right and pull in more queries only when the current index is short. Queries are added to a difference array; a query added late whose range lies entirely to the left of the current index helps nobody any more and is simply counted. Because we never take a query unless some index needed it, the count at the end is the minimum.

## Steps

1. Keep `diff` (a difference array), the running `power` at the current index and `k = 0`.
2. For each index `i`: add `diff[i]` to `power`; while `power < nums[i]`, take query `k` (return `-1` if none is left), and if it reaches `i` or beyond, add its `val` from `max(l, i)` to `r`.
3. Return `k`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
