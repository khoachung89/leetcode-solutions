# 3131. Find the Integer Added to Array I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/find-the-integer-added-to-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One array was made from another by adding the same integer to every element and shuffling. Find that integer.

## Idea

Adding `x` to every element adds `x` to the minimum as well, and order does not matter for the minimum. So `x` is the difference of the two minimums.

## Steps

1. Return `min(nums2) - min(nums1)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
