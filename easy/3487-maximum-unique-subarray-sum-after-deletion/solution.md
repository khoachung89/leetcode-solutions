# 3487. Maximum Unique Subarray Sum After Deletion

**Difficulty:** Easy · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete any elements you like (but not all of them), then take a contiguous run of the remaining elements whose values are all distinct. Maximise the sum of that run.

## Idea

Because we may delete anything, the remaining array can be any non-empty subsequence, and the run can be all of it. So we are really choosing a non-empty set of distinct values. Positive values only help, so take each distinct positive value once. If there is no positive value, we must keep one element, and the best single element is the maximum.

## Steps

1. Collect the distinct positive values.
2. If there are any, return their sum.
3. Otherwise return the maximum element.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
