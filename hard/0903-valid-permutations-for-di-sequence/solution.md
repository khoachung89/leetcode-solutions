# 903. Valid Permutations for DI Sequence

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/valid-permutations-for-di-sequence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string of `'D'` (next value smaller) and `'I'` (next value larger) of length `n` describes the up/down shape of a permutation of `0..n`. Count the permutations with exactly that shape, modulo 10^9 + 7.

## Idea

The actual values do not matter, only their relative order. After placing the first `i + 1` values, describe the state by the **rank** `j` of the last value among those placed (0 = smallest). When a new value is appended with rank `j` among `i + 1` values, every earlier value of rank `>= j` shifts up by one, and the relative order of the old ones is kept. So:

- after an `'I'`, the previous last value had a rank `< j`: `new[j] = dp[0] + ... + dp[j-1]`;
- after a `'D'`, the previous last value had (old) rank `>= j`: `new[j] = dp[j] + ... + dp[i-1]`.

Both are prefix sums of the previous row, so each row costs O(n).

## Steps

1. Start with `dp = [1]` (one value, rank 0).
2. For `i = 1..n`: build prefix sums of `dp`, then fill `new[0..i]` with the rule for `s[i-1]`.
3. Return the sum of the last row modulo 10^9 + 7.

## Complexity

- **Time:** O(n^2): n rows, each built in O(n) with prefix sums.
- **Space:** O(n) for the current row and its prefix sums.
