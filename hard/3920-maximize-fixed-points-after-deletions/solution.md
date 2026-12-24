# 3920. Maximize Fixed Points After Deletions

**Difficulty:** Hard · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-fixed-points-after-deletions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Delete any elements of an array (the rest close up). A position is "fixed" when its value equals its index. Find the largest number of fixed positions you can end with.

## Idea
Pick the elements we want to be fixed. An element with value `v` at original index `i` must end at index `v`, so exactly `v` kept elements stand before it: that needs `v <= i`, and we delete `d = i - v` of the elements before it.

For two chosen elements `(i1, v1)` before `(i2, v2)`:
- their final indexes must increase, so `v1 < v2`;
- between them we keep exactly `v2 - v1 - 1` of the `i2 - i1 - 1` elements available, which is possible exactly when `i2 - v2 >= i1 - v1`, i.e. `d` does not decrease.

The first chosen element needs `v <= i` (`d >= 0`), and elements we do not choose can be kept or deleted freely to fill the gaps. So the answer is the longest chain with `d` non-decreasing and `v` strictly increasing (then `i = v + d` increases automatically).

Sort the candidates by `(d, v)` and take the longest **strictly** increasing subsequence of `v`. Elements with equal `d` are sorted by `v`, so several of them can chain, which is correct: two elements with the same `d` and different `v` fit together.

## Steps
1. Keep only indexes with `nums[i] <= i`; form pairs `(i - nums[i], nums[i])`.
2. Sort the pairs.
3. Run the patience-sorting LIS with `lower_bound` (strict increase) on the values.
4. Return the LIS length.

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
