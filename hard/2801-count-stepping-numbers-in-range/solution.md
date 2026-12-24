# 2801. Count Stepping Numbers in Range

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-stepping-numbers-in-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A stepping number is one whose neighbouring digits always differ by exactly 1. Given two bounds written as decimal strings (up to 100 digits), count the stepping numbers between them, inclusive, modulo 1e9+7.

## Idea

The bounds are far too large to enumerate, so count with a digit DP. Let `f(s)` be the number of stepping numbers in `[1, s]`. Then the answer is `f(high) - f(low) + [low is stepping]` (the correction adds `low` back, since `f(low)` subtracted it).

To compute `f(s)` we build numbers digit by digit, left to right. The only things that matter for the future are:

- the previous digit (the next one must be `prev ± 1`),
- `tight`: whether the prefix so far equals the prefix of `s` (then the next digit cannot exceed `s[i]`),
- `started`: whether a non-zero digit has been placed yet (leading zeros are not real digits and impose no stepping rule).

That is at most 11 × 2 × 2 = 44 states per position, and we just move counts forward through the string.

## Steps

1. `f(s)`: start with one count in state (no previous digit, tight, not started).
2. For each position and each state with count `c`, try every digit `d` from 0 to `s[i]` if tight, else 9:
   - not started and `d = 0`: stay not started (a leading zero);
   - started and `|d - prev| != 1`: skip;
   - otherwise move to (prev = d, tight and d == limit, started).
3. After the last digit, sum the counts of started states.
4. Return `(f(high) - f(low) + isStepping(low)) mod 1e9+7`, normalised to be non-negative.

## Complexity

- **Time:** O(L × 44 × 10) for strings of length L.
- **Space:** O(1) besides the input (two arrays of 44 counts).
