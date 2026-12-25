# 3969. Valid Subarrays With Matching Sum Digits I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sliding Window, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous pieces of a positive integer array whose sum begins and ends with a given digit `x`.

## Idea

The array is short (at most 1500 items), so there are only about 1.1 million subarrays. Fix the left end and extend the right end one step at a time, keeping a running sum: every subarray's sum is then available in O(1). The last digit is `sum % 10`, a cheap filter; only when it matches do we strip digits to find the first one. Sums reach about 1.5·10^12, so use 64-bit integers.

## Steps

1. For each `left`, set `total = 0`.
2. For each `right ≥ left`, add `nums[right]` to `total`.
3. If `total % 10 == x`, divide by 10 until one digit is left; if that digit is `x`, count the subarray.

## Complexity

- **Time:** O(n² · d), with d ≤ 13 digits checked only for sums whose last digit matches.
- **Space:** O(1).
