# 1027. Longest Arithmetic Subsequence

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-arithmetic-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest subsequence of the array (elements kept in their original order, not necessarily adjacent) in which consecutive elements always differ by the same amount.

## Idea

An arithmetic subsequence is pinned down by its last element and its common difference. So let `dp[i][d]` be the length of the longest arithmetic subsequence that ends at index `i` with difference `d`. Any such subsequence of length at least 2 has a previous element `j < i` with `nums[i] - nums[j] = d`, and the part ending at `j` is itself arithmetic with difference `d`. Hence `dp[i][d] = dp[j][d] + 1`, where a missing `dp[j][d]` counts as 1 (just `nums[j]`, so the pair has length 2). Differences are sparse, so one hash map per index holds them.

## Steps

1. Make an empty map `dp[i]` for every index; the answer starts at `min(n, 2)`.
2. For every pair `j < i`: let `d = nums[i] - nums[j]` and `length = dp[j].get(d, 1) + 1`.
3. Keep the larger of `length` and the stored `dp[i][d]`, and update the answer.
4. Return the answer.

## Complexity

- **Time:** O(n²) pairs, each with O(1) average map work.
- **Space:** O(n²) in the worst case for the maps.
