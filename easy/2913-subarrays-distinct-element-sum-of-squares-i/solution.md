# 2913. Subarrays Distinct Element Sum of Squares I

**Difficulty:** Easy · **Tags:** Array, Hash Table, Binary Indexed Tree, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every contiguous subarray, count how many different values it contains and square that count. Return the sum of these squares over all subarrays.

## Idea

The array has at most 100 elements, so there are only about 5,000 subarrays. Fix the left end and extend the right end one step at a time, adding each new value to a set: the set size is the distinct count of the current subarray, so each subarray costs O(1) extra work. The hard version (2916) needs a cleverer sweep.

## Steps

1. For each left end `i`, start an empty set.
2. For each right end `j >= i`, add `nums[j]` to the set and add `size^2` to the total.
3. Return the total.

## Complexity

- **Time:** O(n^2) with hashing.
- **Space:** O(n) for the set.
