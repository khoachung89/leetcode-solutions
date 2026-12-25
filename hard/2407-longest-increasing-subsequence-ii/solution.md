# 2407. Longest Increasing Subsequence II

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Dynamic Programming, Binary Indexed Tree, Segment Tree, Queue, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/longest-increasing-subsequence-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the longest strictly increasing subsequence in which each step up between neighbouring chosen elements is at most `k`.

## Idea

Index the DP by **value** instead of position: `best[v]` is the longest valid subsequence seen so far that ends with value `v`. When we reach a new element `v`, its predecessor must have a value in `[v - k, v - 1]`, so `best[v] = 1 + max(best[v-k .. v-1])`. That is a range-maximum query followed by a point update, which a segment tree (built over the value range) answers in O(log M). Processing elements left to right guarantees that only earlier elements are used as predecessors.

## Steps

1. Build a max segment tree over values `0..max(nums)`, all zeros.
2. For each `v` in order: `cur = 1 + query(max(0, v - k), v - 1)`.
3. Raise the leaf for `v` to `cur` (if larger) and fix its ancestors.
4. Return the largest `cur` seen.

## Complexity

- **Time:** O(n log M), where M is the largest value.
- **Space:** O(M) for the tree.
