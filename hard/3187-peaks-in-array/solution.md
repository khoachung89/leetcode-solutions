# 3187. Peaks in Array

**Difficulty:** Hard · **Tags:** Array, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/peaks-in-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An element is a peak when it is strictly larger than both neighbours. We must answer two kinds of queries online: count the peaks inside a subarray `[l, r]` (where the subarray's own first and last elements never count, since they lack a neighbour inside it), and overwrite one element with a new value. Return the answers of the counting queries in order.

## Idea

Mark each index with a flag: 1 if it is a peak of the whole array, else 0. Inside `[l, r]` the indexes that can be peaks are exactly `l+1 .. r-1`, and for those indexes "peak in the subarray" is the same as "peak in the whole array", because both neighbours lie inside the subarray. So a count query is a range sum of flags, and a point update changes `nums[i]`, which can only change the flags of `i-1`, `i` and `i+1`. A Fenwick tree (binary indexed tree) gives both range sums and point changes in O(log n).

## Steps

1. Compute the flag of every index and load them into a Fenwick tree.
2. Count query `[1, l, r]`: if `r - l < 2` the answer is 0; otherwise it is the flag sum over `l+1 .. r-1`.
3. Update query `[2, i, v]`: set `nums[i] = v`, recompute the flags of `i-1`, `i`, `i+1`, and add the difference of any flag that changed to the tree.

## Complexity

- **Time:** O((n + q) log n).
- **Space:** O(n) for the flags and the tree.
