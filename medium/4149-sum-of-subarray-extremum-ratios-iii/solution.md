# 4149. Sum of Subarray Extremum Ratios III

**Difficulty:** Medium · **Tags:** Array, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every subarray take the integer part of minimum divided by maximum, and add these up.

## Idea

The minimum never exceeds the maximum, so the integer quotient is `1` when they are equal and `0` otherwise. Minimum equals maximum exactly when every element of the subarray is the same. So we only count subarrays that sit inside a run of equal values: a run of length `L` holds `L (L + 1) / 2` of them. Equivalently, while scanning, the current run length is the number of such subarrays ending at the current index.

## Steps

1. Scan left to right, keeping the length of the current run of equal values.
2. Add the run length at every index.

## Complexity

- **Time:** O(n).
- **Space:** O(1). The answer needs 64 bits (up to about `5 · 10^9`).
