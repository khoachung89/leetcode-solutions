# 3627. Maximum Median Sum of Subsequences of Size 3

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Sorting, Game Theory · [Problem on LeetCode](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array length is a multiple of 3. Repeatedly remove any three elements and score their median; return the largest possible total score.

## Idea

Each median needs one element above it, so the best a triple can do is sacrifice the smallest remaining element and pair the two largest: the median is then the second largest. After sorting, the medians taken are the elements at indexes `n-2, n-4, ...`, one for each of the `n/3` rounds, while the smallest `n/3` elements serve as fillers. An exchange argument shows no arrangement does better: the `t`-th best median can be at most the element at `n - 2t` in sorted order.

## Steps

1. Sort ascending.
2. Sum the elements at indexes `n-2, n-4, ...` down to index `n/3`.
3. Return the sum (it can exceed 32 bits).

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorted in place).
