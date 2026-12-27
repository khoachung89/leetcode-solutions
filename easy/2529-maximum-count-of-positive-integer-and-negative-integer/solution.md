# 2529. Maximum Count of Positive Integer and Negative Integer

**Difficulty:** Easy · **Tags:** Array, Binary Search, Counting · [Problem on LeetCode](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sorted array may hold negatives, zeros and positives. Return whichever is larger: the number of negative values or the number of positive values (zeros count as neither).

## Idea

In a sorted array the negatives form a prefix and the positives form a suffix, with any zeros in between. Two lower-bound searches find the borders: the first index holding a value `>= 0` equals the count of negatives, and the first index holding a value `>= 1` starts the positives. This gives O(log n) instead of a full scan.

## Steps

1. `neg` = first index with `nums[i] >= 0` (binary search).
2. `pos` = `n` minus the first index with `nums[i] >= 1`.
3. Return `max(neg, pos)`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
