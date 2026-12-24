# 3624. Number of Integers With Popcount-Depth Equal to K II

**Difficulty:** Hard · **Tags:** Array, Divide and Conquer, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each array value has a popcount depth (steps of replacing a number by its set-bit count until it becomes 1). Answer range queries that count indexes whose depth equals `k`, interleaved with point updates that replace a value.

## Idea

Depth depends only on the value, and for values up to 10^15 it never exceeds 5, so compute it once per value. The problem then is counting a small label in a range under point updates: keep one Fenwick tree per depth (six of them). A query is a range sum in tree `k`; an update moves the index from the tree of its old depth to the tree of its new depth.

## Steps

1. Compute each value's depth by repeated popcount.
2. Build six Fenwick trees, adding 1 at index `i` in the tree of `depth(nums[i])`.
3. Query `[1, l, r, k]`: prefix sum difference in tree `k` (0 if `k` is larger than 5).
4. Update `[2, idx, val]`: if the depth changes, remove the index from the old tree and add it to the new one.

## Complexity

- **Time:** O((n + q) log n), with an O(log log value) depth computation per value.
- **Space:** O(n) (six trees of size n).
