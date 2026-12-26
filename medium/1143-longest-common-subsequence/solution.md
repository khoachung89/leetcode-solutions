# 1143. Longest Common Subsequence

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Longest Common Subsequence · [Problem on LeetCode](https://leetcode.com/problems/longest-common-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest sequence of characters that appears, in order but not necessarily contiguously, in both strings (0 if they share nothing).

## Idea

Look at the last characters of two prefixes `text1[:i]` and `text2[:j]`:

- if they are equal, some longest common subsequence uses both of them, so `dp[i][j] = dp[i-1][j-1] + 1`;
- otherwise at least one of them is unused, so `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.

Each cell needs only the row above and the cell to its left, so one row plus a saved "diagonal" value is enough. Iterating over the longer string outside keeps the row as short as possible.

## Steps

1. Make `text2` the shorter string; `dp` has `len(text2) + 1` zeros.
2. For each character `ch` of `text1`, sweep `j` from 1 to `n`, keeping `diag` = the previous row's `dp[j-1]`:
   - remember `above = dp[j]`;
   - if `ch == text2[j-1]`, set `dp[j] = diag + 1`, else `dp[j] = max(dp[j], dp[j-1])`;
   - set `diag = above`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(min(m, n)).
