# 4111. Count Consistent Subarrays I

**Difficulty:** Easy · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/count-consistent-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the subarrays whose bitwise AND equals their smallest element.

## Idea
The array has at most 100 elements, so all O(n^2) subarrays can be checked. Fix the left end and grow the right end one step at a time: the AND and the minimum of the subarray can both be updated in O(1) from the previous step, so no subarray is recomputed from scratch.

(Useful fact for part II: the AND of a set is a submask of every element, so it is never larger than the minimum, and it equals the minimum exactly when the minimum's bits appear in every element.)

## Steps
1. For each left end `l`, start with `a = m = nums[l]`.
2. For `r = l, l+1, ...`: `a &= nums[r]`, `m = min(m, nums[r])`; count the subarray when `a == m`.

## Complexity
- **Time:** O(n^2).
- **Space:** O(1).
