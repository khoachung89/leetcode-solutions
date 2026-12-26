# 1712. Ways to Split Array Into Three Subarrays

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut an array of non-negative integers into three non-empty contiguous parts so that the sums never decrease from left to right (left ≤ middle ≤ right). Count the ways to do it, modulo `10^9 + 7`.

## Idea

With prefix sums `pre`, a split is two cut points `1 <= i < j < n`: left `= pre[i]`, middle `= pre[j] - pre[i]`, right `= total - pre[j]`. For a fixed `i` the two conditions become bounds on `pre[j]`:

- middle ≥ left: `pre[j] >= 2 · pre[i]`;
- middle ≤ right: `2 · pre[j] <= total + pre[i]`.

Because the numbers are non-negative, `pre` never decreases, so the valid `j` form one contiguous range `[lo, hi)`. Both bounds only grow as `i` grows, so `lo` and `hi` can be two pointers that only move right, giving O(n) overall (binary search per `i` also works in O(n log n)).

Once `3 · pre[i] > total`, the left part is more than a third of everything, so no split with this or a later `i` can work and the loop stops.

## Steps

1. Build prefix sums; let `total = pre[n]`.
2. For `i` from 1 to `n - 2` (stop early when `3 · pre[i] > total`):
   - move `lo` (at least `i + 1`) right while `pre[lo] < 2 · pre[i]`;
   - move `hi` (at least `lo`) right while `hi < n` and `2 · pre[hi] <= total + pre[i]`;
   - add `hi - lo`.
3. Return the count modulo `10^9 + 7`.

## Complexity

- **Time:** O(n), each pointer moves at most `n` steps.
- **Space:** O(n) for the prefix sums.
