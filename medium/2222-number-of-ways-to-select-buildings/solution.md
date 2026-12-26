# 2222. Number of Ways to Select Buildings

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-select-buildings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary string marks each building as one of two types. Count the ways to choose three buildings, in their original order, such that no two consecutive chosen buildings have the same type.

## Idea

With three picks and only two types, "no equal neighbours" forces the pattern to be `010` or `101`. So we count those two subsequences. Scan left to right and keep how many single `0`s and `1`s, and how many `01` and `10` pairs, have appeared so far. A new `0` completes every `01` seen before it into a `010`, and extends every earlier `1` into a `10`; a new `1` does the mirror.

## Steps

1. Counters `zeros`, `ones`, `zeroOne`, `oneZero`, `ways` all start at 0.
2. On `'0'`: `ways += zeroOne`, `oneZero += ones`, `zeros += 1`.
3. On `'1'`: `ways += oneZero`, `zeroOne += zeros`, `ones += 1`.
4. Return `ways` (use a 64-bit integer; it can exceed 2^31).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
