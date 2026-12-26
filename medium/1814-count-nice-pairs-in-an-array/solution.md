# 1814. Count Nice Pairs in an Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-nice-pairs-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

With `rev(x)` the number written backwards, count index pairs `i < j` where `nums[i] + rev(nums[j])` equals `nums[j] + rev(nums[i])`, modulo 10^9 + 7.

## Idea

Move terms so each side depends on one index only: the condition is `nums[i] - rev(nums[i]) == nums[j] - rev(nums[j])`. So a pair is nice exactly when both numbers share the same key `x - rev(x)`. Counting equal-key pairs is a one-pass hash map count: each new element pairs with every earlier element that has its key.

## Steps

1. Keep a map from key to how many elements with that key have been seen.
2. For each `x`, compute `key = x - rev(x)`, add the current count of `key` to the answer, then increment it.
3. Return the answer modulo 10^9 + 7.

## Complexity

- **Time:** O(n · d), with d the number of digits (at most 10).
- **Space:** O(n) for the map.
