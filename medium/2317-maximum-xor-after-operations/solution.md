# 2317. Maximum XOR After Operations

**Difficulty:** Medium · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-after-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may replace any number `nums[i]` by `nums[i] AND (nums[i] XOR x)` for any non-negative `x`, as often as you like. Return the largest possible XOR of the whole array.

## Idea

`a AND (a XOR x)` keeps only bits that were already in `a`, and by choosing `x` you can clear any subset of them. So an operation means "turn off any bits you like in one number", nothing more.

A bit of the final XOR is 1 when an odd number of elements have it. No operation can create a bit, so a bit that appears in no number stays 0. A bit that appears in at least one number can be cleared from all but one of them, leaving it set exactly once. Every bit is independent, so the maximum is the OR of all the numbers.

## Steps

1. `result = 0`.
2. OR every number into `result`.
3. Return `result`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
