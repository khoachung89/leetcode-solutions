# 448. Find All Numbers Disappeared in an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` holds values from 1 to `n`, some repeated, so some values in that range are missing. List the missing values (in increasing order), ideally without extra memory beyond the answer.

## Idea

A set of seen values would solve it in O(n) space. But the values are exactly the valid indices (shifted by one), so the array can be its own set: for each value `v`, flip slot `v - 1` to negative. The sign is the "seen" flag, and the magnitude is untouched, so we can still read the original value at a slot with `abs`. Afterwards, every slot that is still positive was never pointed at, and its index plus one is a missing value.

## Steps

1. For each `x` in the array, let `i = |x| - 1`; if `nums[i] > 0`, negate it.
2. Collect `i + 1` for every index `i` where `nums[i] > 0`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output (the input is modified).
