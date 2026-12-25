# 350. Intersection of Two Arrays II

**Difficulty:** Easy · **Tags:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/intersection-of-two-arrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the common part of two integer arrays as a multiset: a value appears in the answer as many times as the smaller of its counts in the two arrays. Order does not matter.

## Idea

Unlike problem 349, duplicates count. Keep a hash map of how many copies of each value the first array still has available. Walking the second array, every value with a positive count is a match: output it and use up one copy. A value is therefore emitted `min(count1, count2)` times.

Counting the **shorter** array keeps the map small (useful when one array is much smaller or the other is streamed from disk). If both arrays are already sorted, two pointers need no map at all.

## Steps

1. Swap so that `nums1` is the shorter array.
2. Count every value of `nums1` in a map.
3. For each `x` in `nums2`: if `count[x] > 0`, append `x` and decrease `count[x]`.
4. Return the answer.

## Complexity

- **Time:** O(n + m).
- **Space:** O(min(n, m)) for the map.
