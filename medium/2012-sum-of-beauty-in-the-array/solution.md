# 2012. Sum of Beauty in the Array

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/sum-of-beauty-in-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every inner element of the array gets a score: 2 if it is strictly greater than everything to its left and strictly smaller than everything to its right, otherwise 1 if it is strictly between its two neighbours, otherwise 0. Return the sum of the scores.

## Idea

"Greater than everything on the left" is the same as "greater than the maximum of the prefix", and "smaller than everything on the right" is "smaller than the minimum of the suffix". Precomputing the suffix minimums and carrying a running prefix maximum turns each check into O(1). The neighbour test is already local.

## Steps

1. Build `suffixMin[i] = min(nums[i..n-1])` from right to left.
2. Walk `i` from 1 to `n - 2` with `prefixMax = max(nums[0..i-1])`.
3. If `prefixMax < nums[i] < suffixMin[i + 1]`, add 2; else if `nums[i-1] < nums[i] < nums[i+1]`, add 1.
4. Update `prefixMax` with `nums[i]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the suffix minimums.
