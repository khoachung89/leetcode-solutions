# 3883. Count Non Decreasing Arrays With Given Digit Sums

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each position `i` of the array must hold a number from 0 to 5000 whose decimal digits add up to `digitSum[i]`, and the array must never decrease. Count such arrays modulo 10^9 + 7.

## Idea
Build the array left to right. What does the future need to know about the prefix? Only its last value, because the next element must be at least that value. So:

`ways[v]` = number of valid prefixes (up to the current position) ending with the value `v`.

The next position may hold `v` only if `v` has the required digit sum, and then any prefix ending with `u <= v` can be extended: `next[v] = ways[0] + ... + ways[v]`. Scanning `v` upwards keeps that sum as a running prefix sum, so each position costs O(5001) instead of O(5001^2).

There are only 5001 candidate values, and digit sums of `0..5000` are at most 31, so a requested sum above 31 simply gives zero ways.

## Steps
1. Precompute `dsum[v]` for `v` in `0..5000` (`dsum[v] = dsum[v / 10] + v % 10`).
2. Start with `ways[v] = 1` when `dsum[v] == digitSum[0]`.
3. For each later position, sweep `v` upward with a running total of `ways`, writing it into `next[v]` when `dsum[v]` matches.
4. Return the sum of `ways` modulo 10^9 + 7.

## Complexity
- **Time:** O(n * 5001), about five million steps.
- **Space:** O(5001).
