# 2395. Find Subarrays With Equal Sum

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-subarrays-with-equal-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether two different windows of two neighbouring elements (starting at different indices) have the same sum.

## Idea

There are only `n - 1` such windows, and each is identified by its starting index, so "different windows" simply means two different starting positions. The question is whether any sum value repeats among those `n - 1` numbers, which a hash set answers in one pass.

## Steps

1. Walk `i` from 1 to `n - 1` and compute `s = nums[i - 1] + nums[i]`.
2. If `s` is already in the set, return `true`; otherwise add it.
3. Return `false` after the loop.

In C# the sum is kept as a `long`, since two values near 10^9 can overflow a 32-bit int.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
