# 2466. Count Ways To Build Good Strings

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-ways-to-build-good-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string is built by repeatedly appending either a block of `zero` zeros or a block of `one` ones. Count the strings whose length lies between `low` and `high`, modulo 10^9 + 7.

## Idea

Two different sequences of blocks always give two different strings: a block of zeros starts with `0` and a block of ones with `1`, so reading a string from the left decides every block uniquely. Counting strings is therefore the same as counting sequences of blocks.

Then it is the staircase problem (70) with step sizes `zero` and `one`: let `dp[L]` be the number of strings of length exactly `L`. The last block is either zeros or ones, so `dp[L] = dp[L - zero] + dp[L - one]`, with `dp[0] = 1`. The answer adds `dp[L]` for `L` from `low` to `high`.

## Steps

1. Make `dp` of size `high + 1` with `dp[0] = 1`.
2. For `L = 1 .. high`, set `dp[L]` to the sum of `dp[L - zero]` and `dp[L - one]` (when those indexes exist), modulo 10^9 + 7.
3. Add `dp[L]` to the answer whenever `L >= low`.

## Complexity

- **Time:** O(high).
- **Space:** O(high) for the table.
