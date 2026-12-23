# 483. Smallest Good Base

**Difficulty:** Hard · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/smallest-good-base/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a number `n` (as a decimal string, up to about 10^18), find the smallest base `k >= 2` in which `n` is written using only the digit 1. Return `k` as a string.

## Idea

If `n` has `m + 1` ones in base `k`, then `n = 1 + k + k^2 + ... + k^m`. A smaller base needs more digits, so we try digit counts from the largest possible down. Since `k >= 2`, `m` is at most `log2(n)`, which is below 60. For a fixed `m` the sum grows strictly with `k`, so we can binary search `k`. The base `n - 1` always works (`n = 1 + (n - 1)`, the two-digit "11"), so it is the fallback.

The upper end of the search is `floor(n^(1/m)) + 1`: from `k^m < n` we get `k < n^(1/m)`, and the `+1` absorbs floating-point rounding.

## Steps

1. Parse `n` into a 64-bit or big integer.
2. For `m` from `bit_length(n) - 1` down to 2:
   1. Binary search `k` in `[2, floor(n^(1/m)) + 1]`.
   2. Compare `1 + k + ... + k^m` with `n`, stopping as soon as the partial sum passes `n` (this also avoids overflow; C# checks `power > (n - total) / k` before multiplying).
   3. If they are equal, return `k`: it is the smallest because larger `m` were already tried.
3. Return `n - 1`.

JavaScript and TypeScript use `BigInt`, since `n` does not fit in a double.

## Complexity

- **Time:** O(log² n · log n): about 60 digit counts, each with a binary search of O(log n) steps, each step summing up to 60 terms.
- **Space:** O(1).
