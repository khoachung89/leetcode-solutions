# 2389. Longest Subsequence With Limited Sum

**Difficulty:** Easy · **Tags:** Array, Binary Search, Greedy, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-subsequence-with-limited-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every query value, report how many elements of the array we can pick at most (as a subsequence) so that the picked elements add up to no more than that value.

## Idea

Only the sum of the chosen elements matters, not their order, so a subsequence is really just a subset. To fit as many items as possible under a budget, take the smallest ones first. After sorting, the best choice of `k` items is the first `k`, and their sum is a prefix sum. Prefix sums of positive numbers increase, so the answer for a query is the number of prefix sums that do not exceed it: an upper-bound binary search.

## Steps

1. Sort `nums` and build running sums `prefix[i] = nums[0] + ... + nums[i]`.
2. For each query `q`, binary search the first index whose prefix sum is greater than `q`.
3. That index is the count of prefix sums `<= q`, which is the answer.

## Complexity

- **Time:** O((n + m) log n) for sorting and one binary search per query.
- **Space:** O(n) for the prefix sums.
