# 2875. Minimum Size Subarray in Infinite Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeat an array of positive integers forever. Find the length of the shortest contiguous stretch of this infinite sequence whose sum is exactly `target`, or -1 if none exists.

## Idea

Let `total` be the sum of one copy and `n` its length. Any stretch of `n` consecutive elements, wherever it starts, sums to `total`. So a long stretch is "some whole copies" plus a short piece:

- `full = target / total` whole copies contribute `full * n` elements,
- the remaining `rem = target % total` must come from a stretch shorter than `n`, which may wrap around the end of the array.

A wrapping stretch shorter than `n` lives inside `nums + nums`, and because all values are positive, the shortest window with sum `rem` there is found with a classic sliding window. If `rem` is 0, the answer is `full * n` and no window is needed.

## Steps

1. Compute `total`, `full = target / total` and `rem = target % total`.
2. If `rem == 0`, return `full * n`.
3. Slide a window over indexes `0..2n-1` of the doubled array (index `i % n`): extend on the right, shrink on the left while the sum exceeds `rem`, and record the length whenever the sum equals `rem`.
4. If no window was found, return -1; otherwise return `full * n + best`.

## Complexity

- **Time:** O(n), each index enters and leaves the window at most once.
- **Space:** O(1).
