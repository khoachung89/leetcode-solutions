# 673. Number of Longest Increasing Subsequence

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Binary Indexed Tree, Segment Tree, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many strictly increasing subsequences of an integer array have the maximum possible length.

## Idea

The classic O(n^2) LIS DP stores, for each index `i`, the longest increasing subsequence ending there. To count the longest ones we keep a second array: `count[i]` is how many subsequences reach that best length ending at `i`. When an earlier smaller element `j` gives a longer chain, `i` inherits `count[j]`; when it gives a chain of the same best length, its ways are added. The answer is the sum of `count[i]` over all `i` whose length equals the global maximum.

## Steps

1. Start with `length[i] = 1` and `count[i] = 1` for every `i`.
2. For each pair `j < i` with `nums[j] < nums[i]`: if `length[j] + 1` beats `length[i]`, set `length[i] = length[j] + 1` and `count[i] = count[j]`; if it ties, add `count[j]` to `count[i]`.
3. Find the largest length and add up the counts of the indices that reach it.

## Complexity

- **Time:** O(n^2) for the pairs.
- **Space:** O(n) for the two arrays.
