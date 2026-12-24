# 1416. Restore The Array

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/restore-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit string was produced by writing an array of integers from `1` to `k` side by side with no separators. Count how many arrays could have produced it, modulo 10^9 + 7.

## Idea

Cutting the string is a classic "ways to decode" DP. Let `dp[i]` be the number of valid ways to split the suffix starting at `i`. The first piece of that suffix is some `s[i..j]`; it is valid when it has no leading zero and its value is at most `k`. Since `k <= 10^9`, a valid piece has at most 10 digits, so each position tries only a handful of lengths, and we stop as soon as the value exceeds `k` because longer pieces only get bigger.

## Steps

1. `dp[n] = 1` (the empty suffix has one split).
2. For `i` from `n - 1` down to `0`:
   - If `s[i]` is `'0'`, `dp[i] = 0`.
   - Otherwise grow `num` digit by digit over `j = i, i + 1, ...`; while `num <= k`, add `dp[j + 1]`.
3. Return `dp[0]`, keeping every sum modulo 10^9 + 7.

## Complexity

- **Time:** O(n · d) where `d = digits(k) <= 10`.
- **Space:** O(n) for the DP array.
