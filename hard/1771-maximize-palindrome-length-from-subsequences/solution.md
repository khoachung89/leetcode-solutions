# 1771. Maximize Palindrome Length From Subsequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a non-empty subsequence of `word1` and a non-empty subsequence of `word2`, glue them together in that order, and make the result a palindrome. Return the longest possible length, or 0 if no such palindrome exists.

## Idea

Any such string is a subsequence of `s = word1 + word2` that uses at least one character from each half. In a palindrome, the outermost pair is equal and, if it straddles the boundary, guarantees both parts are non-empty. So run the classic longest palindromic subsequence DP on `s`, and only count `dp[i][j]` as a candidate when `s[i] == s[j]`, `i` lies in `word1` and `j` lies in `word2`: then the pair `(i, j)` is the outer pair and the inside is the best palindrome of `s[i+1..j-1]`.

## Steps

1. Let `s = word1 + word2`, `n1 = len(word1)`.
2. Fill `dp[i][j]` (longest palindromic subsequence of `s[i..j]`) for `i` from the end down, `j` from `i` up:
   - `dp[i][i] = 1`;
   - if `s[i] == s[j]`: `dp[i][j] = dp[i+1][j-1] + 2`, and if `i < n1 <= j` update the answer;
   - otherwise `dp[i][j] = max(dp[i+1][j], dp[i][j-1])`.
3. Return the best candidate (0 if none).

## Complexity

- **Time:** O((n1 + n2)²).
- **Space:** O((n1 + n2)²) for the table.
