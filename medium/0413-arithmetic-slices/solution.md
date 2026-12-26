# 413. Arithmetic Slices

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/arithmetic-slices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays of length at least 3 in which every two neighbouring elements differ by the same amount.

## Idea

Let `dp[i]` be the number of arithmetic slices that end exactly at index `i`. If `nums[i]` continues the difference of the previous two elements, every slice ending at `i - 1` can be extended by one element, and there is one new slice of length 3 (`i-2..i`): `dp[i] = dp[i-1] + 1`. If the difference breaks, no slice ends at `i`: `dp[i] = 0`. The answer is the sum of all `dp[i]`, and only the previous value is needed.

## Steps

1. `endingHere = 0`, `total = 0`.
2. For `i` from 2: if `nums[i] - nums[i-1] == nums[i-1] - nums[i-2]`, increment `endingHere` and add it to `total`; else reset `endingHere` to 0.
3. Return `total`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
