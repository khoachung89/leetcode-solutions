# 233. Number of Digit One

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Recursion · [Problem on LeetCode](https://leetcode.com/problems/number-of-digit-one/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a non-negative integer `n`, count how many times the digit `1` is written in total when you write out every integer from 0 to `n`.

## Idea

Counting number by number is far too slow for `n` near 10^9. Instead, look at one decimal position at a time (units, tens, hundreds, ...) and count how many numbers in `0..n` have a `1` in that position. Summing over positions gives the answer, because every written `1` sits in exactly one position.

For position value `m`, split `n` into three parts: `high = n / (10m)` (digits to the left), `cur` (the digit at the position) and `low = n % m` (digits to the right).

- Each of the `high` complete cycles of length `10m` puts a `1` in that position exactly `m` times: `high * m`.
- In the last, partial cycle:
  - if `cur > 1`, the full block of `m` numbers with a `1` there has been passed: `+ m`;
  - if `cur == 1`, only the numbers from `...1000` up to `n` have it: `+ low + 1`;
  - if `cur == 0`, the block has not been reached: `+ 0`.

Example, `n = 1314`, tens position (`m = 10`): `high = 13`, `cur = 1`, `low = 4`, so `13 * 10 + 4 + 1 = 135` numbers have a `1` in the tens place.

## Steps

1. Set `total = 0` and `m = 1`.
2. While `m <= n`: compute `high`, `cur`, `low`; add `high * m`, then `m` if `cur > 1` or `low + 1` if `cur == 1`.
3. Multiply `m` by 10 and repeat.
4. Return `total`.

In C#, use 64-bit arithmetic: `m * 10` overflows an `int` when `n` is close to 10^9.

## Complexity

- **Time:** O(log n), one step per decimal digit.
- **Space:** O(1).
