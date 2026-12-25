# 7. Reverse Integer

**Difficulty:** Medium · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/reverse-integer/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse the decimal digits of a signed 32-bit integer, keeping its sign. If the reversed value does not fit in a signed 32-bit integer, return 0. The intended solution should not rely on a wider (64-bit) integer type.

## Idea

Pop digits off the end with `% 10` and `/ 10`, and push them onto the result with `result * 10 + digit`. The only tricky part is overflow: we must detect it *before* computing `result * 10 + digit`, because that computation itself would overflow.

`INT_MAX = 2147483647` is `214748364 * 10 + 7`, so appending a digit is safe only if `result < 214748364`, or `result == 214748364` and `digit <= 7`. On the negative side `INT_MIN = -2147483648` is `-214748364 * 10 - 8`, which gives the mirror-image test. Both checks only use numbers that already fit in 32 bits.

## Steps

1. `result = 0`.
2. While `x != 0`:
   - `digit = x % 10` (in C#, JS and TS this remainder keeps the sign of `x`), then drop it: `x = trunc(x / 10)`.
   - If `result > INT_MAX / 10`, or `result == INT_MAX / 10` and `digit > 7`, return 0.
   - If `result < INT_MIN / 10`, or `result == INT_MIN / 10` and `digit < -8`, return 0.
   - `result = result * 10 + digit`.
3. Return `result`.

In Python, `%` and `//` round towards negative infinity, so the Python version works on `abs(x)` and puts the sign back at the end. Checking the positive bound is enough there: a reversed magnitude of exactly `2^31` would need the input `8463847412`, which is not a 32-bit number.

## Complexity

- **Time:** O(log |x|), one step per digit (at most 10).
- **Space:** O(1).
