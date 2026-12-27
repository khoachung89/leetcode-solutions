# 2562. Find the Array Concatenation Value

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-array-concatenation-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the first and last numbers of an array, glue their decimal digits together (first then last) and add that number to a running total; a lone middle number is added as it is. Return the total.

## Idea

Removing from both ends is exactly what two pointers moving toward each other do, with no real deletion. Gluing `a` and `b` means `a * 10^d + b`, where `d` is the number of digits of `b` (or simply converting both to strings and back).

## Steps

1. Set `i = 0`, `j = n - 1`, `total = 0`.
2. While `i < j`, add the concatenation of `nums[i]` and `nums[j]`, then move both pointers inward.
3. If `i == j`, add `nums[i]`.
4. Return `total` (a 64-bit value in C#).

## Complexity

- **Time:** O(n · D), where D is the number of digits (at most 5 here), so effectively O(n).
- **Space:** O(1) extra (O(D) for temporary strings).
