# 639. Decode Ways II

**Difficulty:** Hard · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/decode-ways-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Letters A to Z are encoded as 1 to 26. Count the ways to decode a digit string in which `*` stands for any digit from 1 to 9, modulo 1 000 000 007.

## Idea

It is the same recurrence as Decode Ways (91): the prefix of length `i` ends either with a one-character letter or with a two-character letter, so

`f(i) = one(s[i]) · f(i-1) + two(s[i-1], s[i]) · f(i-2)`

The only new part is that a single position or a pair now has a *number* of valid readings instead of 0 or 1:

- `one(c)`: 9 for `*`, 0 for `0`, otherwise 1.
- `two(a, b)`: `**` gives 15 (11-19 and 21-26); `*d` gives 2 if `d ≤ 6` (1d and 2d), else 1; `1*` gives 9, `2*` gives 6, any other `d*` gives 0; two digits give 1 when they form 10..26.

Only the last two values of `f` are needed.

## Steps

1. `prev2 = 1` (empty prefix), `prev1 = one(s[0])`.
2. For each `i ≥ 1`, `cur = (one(s[i]) · prev1 + two(s[i-1], s[i]) · prev2) mod M`; shift the window.
3. Return `prev1`.

Products stay below about 2.4·10¹⁰, so 64-bit integers (or JavaScript doubles) are exact.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
