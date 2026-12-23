# 115. Distinct Subsequences

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/distinct-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count in how many ways the string `t` can be picked out of `s` as a subsequence, that is, how many sets of positions in `s` (kept in order) spell `t`.

## Idea

Read `s` one character at a time and keep, for every prefix of `t`, the number of ways it can already be formed. Call it `dp[j]` for the prefix of length `j`.

When the next character `c` of `s` arrives, every way that existed before is still valid (we may simply not use `c`). In addition, if `c` equals `t[j-1]`, each way of forming the shorter prefix `t[:j-1]` can be extended by this `c`. So:

- `dp[j] += dp[j-1]` when `t[j-1] == c`, otherwise `dp[j]` is unchanged;
- `dp[0] = 1` always: the empty prefix is formed by choosing nothing.

This is the 2D table `ways[i][j]` (first `i` characters of `s`, first `j` of `t`) with only the current row kept. The row must be updated from right to left so that `dp[j-1]` still refers to the old row when `dp[j]` reads it; otherwise one character of `s` could be used twice.

**Overflow note:** the final answer fits in 32 bits, but intermediate cells can become enormous (for example when the last letter of `t` never appears in `s`). Any cell that actually contributes to the answer is at most the answer, because counts only ever get added. So huge cells are harmless: Python has big integers, JavaScript only loses precision in cells that do not matter, and C# uses `long` with unchecked arithmetic.

## Steps

1. Create `dp` of length `len(t) + 1` filled with 0, and set `dp[0] = 1`.
2. For each character `c` of `s`, loop `j` from `len(t)` down to 1; if `t[j-1] == c`, add `dp[j-1]` to `dp[j]`.
3. Return `dp[len(t)]`.

## Complexity

- **Time:** O(m · n) for `m = len(s)`, `n = len(t)`.
- **Space:** O(n) for the single DP row.
