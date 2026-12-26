# 3364. Minimum Positive Sum Subarray

**Difficulty:** Easy · **Tags:** Array, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-positive-sum-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among subarrays whose length is between `l` and `r`, find the smallest sum that is strictly positive, or `-1` if no such subarray has a positive sum.

## Idea

The array is short (at most 100 elements), so try every start and extend the end one element at a time while keeping a running sum. Each extension gives the sum of one subarray in O(1); keep the smallest positive one among those with an allowed length.

## Steps

1. For each start `i`, reset the running sum.
2. Extend the end `j` up to `i + r - 1`; once the length is at least `l` and the sum is positive, update the best.
3. Return the best, or `-1` if none was found.

## Complexity

- **Time:** O(n * r), at most O(n^2).
- **Space:** O(1).
