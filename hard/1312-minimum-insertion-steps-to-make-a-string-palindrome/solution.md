# 1312. Minimum Insertion Steps to Make a String Palindrome

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest number of characters you must insert (anywhere) into a string so that it reads the same backwards.

## Idea

Look at the two ends of a substring `s[i..j]`:

- If `s[i] == s[j]`, they already mirror each other, so the cost is that of the inside `s[i+1..j-1]`.
- Otherwise one end must get a partner inserted on the other side. Either fix `s[i]` (insert a copy after `s[j]`) and solve `s[i+1..j]`, or fix `s[j]` and solve `s[i..j-1]`; take the cheaper one plus 1.

This is an interval DP: `dp[i][j]` depends only on shorter intervals, so filling `i` from right to left and `j` from left to right works. An equivalent view is `n - LPS(s)`, the characters outside the longest palindromic subsequence each need one partner.

Row `i` only needs row `i + 1`, so a single array suffices: before overwriting `dp[j]`, its old value is `dp[i+1][j]`, `dp[j-1]` already holds `dp[i][j-1]`, and the old `dp[j-1]` saved in a variable gives the diagonal `dp[i+1][j-1]`.

## Steps

1. `dp` is an array of `n` zeros (single characters and empty ranges cost 0).
2. For `i` from `n - 2` down to 0, with `prevDiag = 0`, loop `j` from `i + 1` to `n - 1`:
   - save `below = dp[j]`;
   - set `dp[j] = prevDiag` if `s[i] == s[j]`, else `1 + min(below, dp[j-1])`;
   - set `prevDiag = below`.
3. Return `dp[n - 1]`.

## Complexity

- **Time:** O(n²) over all pairs `i < j`.
- **Space:** O(n) with the rolling array.
