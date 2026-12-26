# 4144. Sum of Subarray Extremum Ratios I

**Difficulty:** Easy · **Tags:** Array, Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every contiguous subarray take its largest value divided by its smallest value (as a real number) and add all of these up.

## Idea

The array holds at most 100 numbers, so there are only about 5000 subarrays. Fix the left end, extend the right end one step at a time and update the running maximum and minimum; each step adds one ratio in O(1).

## Steps

1. For each start `i`, set `mx = mn = nums[i]`.
2. For each end `j >= i`, update `mx` and `mn` with `nums[j]` and add `mx / mn`.

## Complexity

- **Time:** O(n²).
- **Space:** O(1).
