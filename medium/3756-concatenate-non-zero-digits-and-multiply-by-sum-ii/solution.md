# 3756. Concatenate Non-Zero Digits and Multiply by Sum II

**Difficulty:** Medium · **Tags:** Math, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `[l, r]` on a digit string `s`, take the substring, drop its zeros, read the rest as a number `x`, and return `x` times the substring's digit sum, modulo 10^9 + 7.

## Idea

This is the many-query version of 3754, so precompute prefix arrays and answer each query in O(1).

- `dsum[i]`: digit sum of `s[:i]`. The digit sum of the query is `dsum[r+1] - dsum[l]`.
- `cnt[i]`: how many non-zero digits `s[:i]` has.
- `val[i]`: those non-zero digits concatenated, modulo the prime.

The concatenation for the query is what `val[r+1]` adds on top of `val[l]`: `val[r+1] = val[l] * 10^k + x` where `k = cnt[r+1] - cnt[l]` is the number of non-zero digits in the range. So `x = val[r+1] - val[l] * 10^k`, with precomputed powers of 10, the same trick as a rolling hash.

## Steps

1. Build `dsum`, `cnt`, `val` and `pow10` in one pass over `s`.
2. For a query `[l, r]`: `k = cnt[r+1] - cnt[l]`, `x = (val[r+1] - val[l] * pow10[k]) mod p`.
3. Return `x * (dsum[r+1] - dsum[l]) mod p` for each query.

## Complexity

- **Time:** O(m + q) for a string of length m and q queries
- **Space:** O(m)
