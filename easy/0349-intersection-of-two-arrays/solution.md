# 349. Intersection of Two Arrays

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/intersection-of-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the distinct values that appear in both of two integer arrays, in any order.

## Idea

Put the first array in a hash set, so "is `x` in the first array?" takes O(1). Walk the second array; when a value is found in the set, record it and **remove** it from the set. The removal makes sure a value repeated in the second array is reported only once, without a second set for the result.

Alternative without hashing: sort both arrays and walk them with two pointers, skipping duplicates.

## Steps

1. Build a set `seen` from `nums1`.
2. For each `x` in `nums2`: if `x` is in `seen`, append it to the answer and remove it from `seen`.
3. Return the answer.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n) for the set.
