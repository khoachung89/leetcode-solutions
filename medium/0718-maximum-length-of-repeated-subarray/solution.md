# 718. Maximum Length of Repeated Subarray

**Difficulty:** Medium · **Tags:** Array, Binary Search, Dynamic Programming, Sliding Window, Rolling Hash, Hash Function · [Problem on LeetCode](https://leetcode.com/problems/maximum-length-of-repeated-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two integer arrays, find the length of the longest contiguous block of values that appears in both of them.

## Idea

This is the longest common substring problem on arrays. Fix where the common block *ends*: in `nums1` at index `i - 1` and in `nums2` at index `j - 1`. If those two values differ, no common block ends there (length 0). If they are equal, the block is one longer than the block ending one step earlier in both arrays. So

`dp[i][j] = dp[i-1][j-1] + 1` when `nums1[i-1] == nums2[j-1]`, otherwise `0`,

and the answer is the largest entry. Unlike LCS, a mismatch resets to 0 instead of borrowing from a neighbour, because the block must be contiguous.

Each row only reads the diagonal of the row above, so one array is enough if it is filled from right to left (then `dp[j-1]` still holds the old row's value when `dp[j]` is computed).

## Steps

1. Make `dp` of length `len(nums2) + 1`, all zeros; `best = 0`.
2. For each value `a` in `nums1`, loop `j` from `len(nums2)` down to 1.
3. If `a == nums2[j-1]`, set `dp[j] = dp[j-1] + 1` and update `best`; otherwise set `dp[j] = 0`.
4. Return `best`.

Binary search on the length with rolling hashes reaches O((m + n) log min(m, n)) but is more involved; the DP is fast enough here.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n), one row.
