# 3698. Split Array With Minimum Difference

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/split-array-with-minimum-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the array into a non-empty left part that rises strictly and a non-empty right part that falls strictly. Among all such cuts return the smallest absolute difference between the two parts' sums, or `-1` if no cut works.

## Idea

A cut after index `i` is valid when the prefix `nums[0..i]` is strictly increasing and the suffix `nums[i+1..]` is strictly decreasing. Both conditions are monotone ("once broken, broken for every longer prefix/suffix"), so two boolean arrays computed in one pass each answer them in O(1). A running prefix sum and the total give both sums for each cut.

## Steps

1. `inc[i]`: prefix up to `i` strictly increasing (left to right pass).
2. `dec[i]`: suffix from `i` strictly decreasing (right to left pass).
3. Sweep `i = 0..n-2` with a running prefix sum; when `inc[i] && dec[i+1]`, update the best `|prefix - (total - prefix)|`.
4. Return the best, or `-1` if no cut was valid.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the flags.
