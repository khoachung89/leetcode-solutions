# 268. Missing Number

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Binary Search, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/missing-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` holds distinct numbers taken from `0..n`, so exactly one number of that range is absent. Find it in linear time and constant extra space.

## Idea

If we XOR together every number in `0..n` and every value in the array, each present number appears twice and cancels (`x ^ x = 0`); only the missing number appears once and survives. The indices `0..n-1` plus `n` itself give the full range, so a single loop does it.

The sum formula `n(n+1)/2 - sum(nums)` works too; XOR has the small advantage that it can never overflow.

## Steps

1. Start with `missing = n`.
2. For each index `i`, XOR in both `i` and `nums[i]`.
3. Return `missing`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
