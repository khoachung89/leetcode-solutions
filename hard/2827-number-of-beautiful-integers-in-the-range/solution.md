# 2827. Number of Beautiful Integers in the Range

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-beautiful-integers-in-the-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An integer is beautiful when it has as many even digits as odd digits and is divisible by `k`. Count the beautiful integers in `[low, high]`.

## Idea

Count beautiful integers in `1..n` and answer `count(high) - count(low - 1)`. For `count(n)` build the number digit by digit from the left (digit DP). What we need to remember about the prefix is small:

- `diff` = even digits minus odd digits (between -10 and 10),
- `rem` = the prefix value modulo `k` (appending digit `d` gives `(rem * 10 + d) % k`),
- `started`: whether a non-zero digit has appeared yet (leading zeros are not digits of the number),
- `tight`: whether the prefix still equals `n`'s prefix, which caps the next digit at `n`'s digit.

At the end a number counts if it started, `diff == 0` and `rem == 0`. States that are not tight do not depend on `n`'s remaining digits, so they are memoized.

## Steps

1. Write `n` as a digit list.
2. `go(pos, diff, rem, started, tight)` tries every digit `d` up to `digits[pos]` (if tight) or 9, updating `diff` only once started.
3. At `pos == len`, return 1 if `started and diff == 0 and rem == 0`.
4. Memoize non-tight states; return `count(high) - count(low - 1)`.

## Complexity

- **Time:** O(L · 21 · k · 2 · 10) with L ≤ 10 digits, about 84,000 transitions per count.
- **Space:** O(L · 21 · k) for the memo.
