# 516. Longest Palindromic Subsequence

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-palindromic-subsequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest palindrome you can obtain from a string by deleting characters (keeping the rest in order).

## Idea

Look at the two ends of a substring `s[i..j]`. If they match, both can wrap the best palindrome of the inside `s[i+1..j-1]`, adding 2. If they differ, at least one end is unused, so the answer is the better of dropping the left end or the right end. This interval recurrence only needs the row for `i + 1`, so one array is enough.

## Steps

1. Let `dp[i][j]` be the answer for `s[i..j]`; `dp[i][i] = 1`.
2. Fill `i` from the end to the start, and `j` from `i + 1` to the end:
   - `s[i] == s[j]`: `dp[i][j] = dp[i+1][j-1] + 2`.
   - otherwise: `dp[i][j] = max(dp[i+1][j], dp[i][j-1])`.
3. Keep only one row: before overwriting `dp[j]` save it, because it becomes `dp[i+1][j-1]` for the next `j`.
4. Return `dp[0][n-1]`.

## Complexity

- **Time:** O(n²) over all pairs `(i, j)`.
- **Space:** O(n) with the rolling row.
