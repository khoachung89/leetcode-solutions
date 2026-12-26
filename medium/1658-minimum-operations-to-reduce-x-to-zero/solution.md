# 1658. Minimum Operations to Reduce X to Zero

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-reduce-x-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take an element from the left end or the right end of an array of positive integers and subtract it from `x`. Find the fewest removals that bring `x` exactly to zero, or `-1` if that cannot happen.

## Idea

Whatever we remove is a prefix plus a suffix, so what stays is one contiguous block in the middle. The removed part sums to `x` exactly when the kept block sums to `total - x`. Minimizing removals is the same as maximizing the length of that kept block. Because every number is positive, a sliding window finds the longest subarray with a given sum in one pass: grow on the right, shrink on the left while the sum is too large.

## Steps

1. `target = total - x`. If it is negative, return -1.
2. Slide a window: add `nums[right]`; while the window sum exceeds `target`, drop `nums[left]` and move `left`.
3. When the sum equals `target`, record the window length.
4. If no window matched, return -1; otherwise return `n - longest`. (`target = 0` gives an empty window, so the answer is `n`.)

## Complexity

- **Time:** O(n), each index enters and leaves the window once.
- **Space:** O(1).
