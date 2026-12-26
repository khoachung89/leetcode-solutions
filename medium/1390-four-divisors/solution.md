# 1390. Four Divisors

**Difficulty:** Medium · **Tags:** Array, Math, Prime Factorization, Sieve Theory · [Problem on LeetCode](https://leetcode.com/problems/four-divisors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the numbers of an array, keep only those that have exactly four positive divisors, and return the sum of all divisors of the kept numbers (0 if none qualify).

## Idea

Divisors come in pairs `(d, n / d)` with `d <= sqrt(n)`, so trying every `d` up to `sqrt(n)` finds all of them. A perfect square has one unpaired divisor (`d == n / d`), which must be counted once. As soon as more than four divisors have turned up, the number cannot qualify, so we stop early.

With values up to 10^5, `sqrt(n)` is at most about 316, so each number costs a few hundred steps.

A number theory view explains which numbers pass: exactly four divisors means `n = p * q` for distinct primes `p`, `q` (divisors `1, p, q, pq`) or `n = p^3` (divisors `1, p, p^2, p^3`). The enumeration does not need that fact, but it is a good check for hand-made tests.

## Steps

1. For each `n`, set `count = 0`, `sum = 0`.
2. For `d = 1, 2, ...` while `d * d <= n`: if `d` divides `n`, add `d` and `n / d` (only `d` when they are equal) and update `count`; stop if `count > 4`.
3. If `count == 4`, add `sum` to the answer.

## Complexity

- **Time:** O(n * sqrt(M)), where M is the largest value.
- **Space:** O(1).
