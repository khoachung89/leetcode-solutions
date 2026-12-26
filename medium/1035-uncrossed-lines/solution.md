# 1035. Uncrossed Lines

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/uncrossed-lines/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two arrays are written on two parallel lines. You may join equal values across the lines with straight segments, but segments may not cross or share an endpoint. Find the largest number of segments you can draw.

## Idea

Segments do not cross exactly when they join positions in the same order on both sides: if `i1 < i2` on top then `j1 < j2` at the bottom. So a set of segments is a pair of equal subsequences, and the answer is the **longest common subsequence** of the two arrays. Use the classic LCS table: `dp[i][j]` is the answer for the first `i` items of `nums1` and the first `j` of `nums2`. If the last items match, `dp[i][j] = dp[i-1][j-1] + 1`; otherwise drop one of them: `max(dp[i-1][j], dp[i][j-1])`. Only the previous row is needed, so one array plus a saved diagonal value is enough.

## Steps

1. `dp` = zeros of length `len(nums2) + 1`.
2. For each `a` in `nums1`, sweep `j = 1..len(nums2)` keeping `diag` = old `dp[j-1]`:
   - if `a == nums2[j-1]`: `dp[j] = diag + 1`;
   - else `dp[j] = max(dp[j], dp[j-1])`.
3. Return `dp[len(nums2)]`.

## Complexity

- **Time:** O(m * n).
- **Space:** O(n) for one row.
