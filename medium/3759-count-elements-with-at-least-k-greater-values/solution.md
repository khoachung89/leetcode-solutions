# 3759. Count Elements With at Least K Greater Values

**Difficulty:** Medium · **Tags:** Array, Binary Search, Divide and Conquer, Sorting, Quickselect · [Problem on LeetCode](https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the elements that have at least `k` elements of the array strictly greater than them.

## Idea

Sort the array. If `k = 0` every element qualifies. Otherwise let `p` be the k-th largest value (`a[n - k]` after sorting).

- An element `x < p` has the top `k` elements (all `>= p > x`) above it, so it qualifies.
- An element `x >= p` does not: any value strictly greater than `x` is also strictly greater than `p`, and at most `k - 1` values are, because `p` itself sits at the k-th place from the top.

So the answer is the number of elements strictly smaller than the k-th largest value, which also handles ties correctly.

## Steps

1. If `k == 0`, return `n`.
2. Sort a copy of the array and read `p = a[n - k]`, the k-th largest value.
3. Return the number of elements strictly less than `p`.

## Complexity

- **Time:** O(n log n) for the sort (quickselect would give O(n) on average)
- **Space:** O(n) for the sorted copy
