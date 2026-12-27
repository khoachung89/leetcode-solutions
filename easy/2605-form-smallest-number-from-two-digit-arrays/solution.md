# 2605. Form Smallest Number From Two Digit Arrays

**Difficulty:** Easy · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays of distinct non-zero digits are given. Return the smallest positive number whose decimal digits include at least one digit from each array.

## Idea

A single digit that appears in both arrays is a one-digit answer, and any one-digit answer beats any two-digit one, so take the smallest common digit if there is one. Otherwise the answer has two digits: the minimum of each array, with the smaller one in front.

## Steps

1. Put `nums1` in a set and find the smallest digit of `nums2` that is in it.
2. If found, return it.
3. Otherwise with `a = min(nums1)`, `b = min(nums2)`, return `min(a, b) * 10 + max(a, b)`.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n) for the set (at most 9 digits).
