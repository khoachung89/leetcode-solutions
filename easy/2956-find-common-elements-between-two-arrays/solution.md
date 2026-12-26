# 2956. Find Common Elements Between Two Arrays

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-common-elements-between-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return two counts: how many positions of the first array hold a value that also appears in the second, and the same for the second array against the first.

## Idea

Turn each array into a set so membership checks are O(1), then count positions (duplicates count every time, so iterate over the arrays, not the sets).

## Steps

1. Build sets `s1` from `nums1` and `s2` from `nums2`.
2. Count elements of `nums1` that are in `s2`, and elements of `nums2` that are in `s1`.
3. Return both counts.

## Complexity

- **Time:** O(n + m).
- **Space:** O(n + m) for the sets.
