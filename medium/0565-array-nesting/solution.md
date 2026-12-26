# 565. Array Nesting

**Difficulty:** Medium · **Tags:** Array, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/array-nesting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `0..n-1`. Starting at an index and repeatedly jumping to the index stored there, you visit a set of distinct values before returning to the start. Return the largest such set over all starting points.

## Idea

Because every value appears exactly once, the map `i -> nums[i]` is a permutation, and a permutation splits into disjoint cycles. Starting anywhere on a cycle visits exactly that cycle, so the answer is the length of the longest cycle. Once an index has been walked, its whole cycle is known, so no index needs to be walked twice.

## Steps

1. Keep a `visited` array.
2. For each start index, follow `i = nums[i]` while `i` is unvisited, marking and counting.
3. The count is the length of a new cycle (0 if the start was already visited); keep the maximum.

## Complexity

- **Time:** O(n), each index is marked once.
- **Space:** O(n) for `visited` (marking inside `nums` would make it O(1) but changes the input).
