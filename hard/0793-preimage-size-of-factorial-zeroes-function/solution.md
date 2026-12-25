# 793. Preimage Size of Factorial Zeroes Function

**Difficulty:** Hard · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Let `z(x)` be the number of trailing zeroes of `x!`. For a given `k`, count the non-negative integers `x` with `z(x) = k`.

## Idea

`z(x) = x/5 + x/25 + x/125 + ...` (integer division) never decreases as `x` grows, so the `x` with `z(x) = k` form one contiguous range: from the first `x` with `z(x) >= k` up to, but not including, the first `x` with `z(x) >= k + 1`. Both bounds come from a binary search. Since `z` only changes at multiples of 5, the range has length 5, or 0 when `z` jumps over `k` (for example from 5 at x = 24 straight to 6 at x = 25, so no x has exactly 5 zeroes).

## Steps

1. `z(x)`: repeatedly divide by 5 and add the quotients.
2. `first(t)`: binary search the smallest `x` in `[0, 5t]` with `z(x) >= t` (`z(5t) >= t` because `5t / 5 = t` already).
3. Return `first(k + 1) - first(k)`.

## Complexity

- **Time:** O(log² k): two binary searches over a range of size about 5k, each step computing `z` in O(log k).
- **Space:** O(1).

Values reach about 5·10⁹, so C# uses `long`.
