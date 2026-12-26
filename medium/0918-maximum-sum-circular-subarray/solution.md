# 918. Maximum Sum Circular Subarray

**Difficulty:** Medium · **Tags:** Array, Divide and Conquer, Dynamic Programming, Queue, Monotonic Queue · [Problem on LeetCode](https://leetcode.com/problems/maximum-sum-circular-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is circular (the end connects back to the start). Find the largest sum of a non-empty contiguous piece, where a piece may wrap around but may use each position at most once.

## Idea

A best piece either does not wrap, or it wraps. The non-wrapping case is plain Kadane. A wrapping piece is the whole array minus a contiguous middle piece, so its sum is `total - (some middle sum)`, which is largest when the removed middle has the **smallest** sum: run Kadane a second time for the minimum. One trap: if all numbers are negative, the minimum piece is the whole array and `total - min = 0` would stand for an empty piece, which is not allowed; in that case the answer is the plain maximum.

## Steps

1. In one pass keep `total`, the running/best maximum sum (Kadane) and the running/best minimum sum.
2. If `bestMax < 0`, every number is negative: return `bestMax`.
3. Otherwise return `max(bestMax, total - bestMin)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
