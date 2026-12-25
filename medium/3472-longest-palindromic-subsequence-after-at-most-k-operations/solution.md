# 3472. Longest Palindromic Subsequence After at Most K Operations

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/longest-palindromic-subsequence-after-at-most-k-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation shifts one letter to its neighbour in a circular alphabet (`z` wraps to `a`). With at most `k` operations in total, find the longest palindromic subsequence the string can have.

## Idea

Only the letters that end up paired in the palindrome need to change, and making two letters `a` and `b` equal costs their circular distance `min(|a-b|, 26-|a-b|)` (move one of them, or meet in the middle: same total). So this is the classic longest palindromic subsequence DP with one extra dimension: the operation budget. `dp[i][j][r]` is the best length inside `s[i..j]` with at most `r` operations:

- skip the left end: `dp[i+1][j][r]`
- skip the right end: `dp[i][j-1][r]`
- pair the ends if `cost(s[i], s[j]) <= r`: `2 + dp[i+1][j-1][r - cost]`

## Steps

1. Process `i` from right to left, keeping only the layer for `i+1` (`prev`) and the current layer (`cur`).
2. Set `cur[i][r] = 1` for every budget (a single letter is a palindrome).
3. For `j > i` and each budget `r`, take the best of the three choices above (an empty inside counts 0).
4. The answer is `dp[0][n-1][k]`.

## Complexity

- **Time:** O(n² · k).
- **Space:** O(n · k) with two rolling layers.
