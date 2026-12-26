# 583. Delete Operation for Two Strings

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/delete-operation-for-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each step removes one character from either of two words. Find the fewest steps that make the two words identical.

## Idea

Deleting only ever leaves a subsequence of each word, and the two leftovers must be equal, so what survives is a common subsequence. To delete as little as possible, keep the *longest* common subsequence (LCS). If its length is `L`, we delete `m - L` characters from the first word and `n - L` from the second: `m + n - 2L` in total.

## Steps

1. Compute the LCS with the usual table `dp[i][j]` = LCS of the prefixes `word1[:i]` and `word2[:j]`:
   equal last characters give `dp[i-1][j-1] + 1`, otherwise `max(dp[i-1][j], dp[i][j-1])`.
2. Keep only one row: `dp[j]` before the update is the "up" value, and a variable `diag` carries the "up-left" value.
3. Return `m + n - 2 * dp[n]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for one row.
