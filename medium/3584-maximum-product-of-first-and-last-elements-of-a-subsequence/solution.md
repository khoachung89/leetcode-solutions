# 3584. Maximum Product of First and Last Elements of a Subsequence

**Difficulty:** Medium · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subsequences of length `m`, find the largest product of the subsequence's first and last elements.

## Idea

Only the two ends matter: a length-`m` subsequence with ends at indexes `i` and `j` exists exactly when `j - i >= m - 1` (the middle can be filled with any `m - 2` elements between them). So we need the best `nums[i] * nums[j]` with `i <= j - (m - 1)`. For a fixed `j` the best partner is either the largest or the smallest value among the allowed `i` (sign matters), and both can be maintained as `j` moves right.

## Steps

1. Keep `lo` and `hi`, the minimum and maximum of `nums[0..j-m+1]`.
2. For `j` from `m - 1` to n - 1: fold `nums[j - m + 1]` into `lo` and `hi`.
3. Update the answer with `nums[j] * lo` and `nums[j] * hi`.
4. Return the answer (use 64-bit integers).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
