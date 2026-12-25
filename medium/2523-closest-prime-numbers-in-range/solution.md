# 2523. Closest Prime Numbers in Range

**Difficulty:** Medium · **Tags:** Math, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/closest-prime-numbers-in-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Within a range `[left, right]`, find two primes `a < b` whose difference is as small as possible; on ties prefer the smaller `a`. Return `[-1, -1]` when the range holds fewer than two primes.

## Idea

The closest pair of primes is always a pair of consecutive primes, because any prime between `a` and `b` would give a smaller gap. So list the primes of the range in increasing order and compare neighbours. With `right` up to `10^6`, a Sieve of Eratosthenes marks every composite in near-linear time. Scanning upward and replacing the best pair only on a strictly smaller gap automatically keeps the smallest `a` on ties.

## Steps

1. Sieve up to `right`: for every unmarked `i` with `i * i <= right`, mark `i*i, i*i + i, ...` as composite.
2. Walk `x` from `max(left, 2)` to `right`, skipping composites, remembering the previous prime `prev`.
3. When a prime `x` follows `prev` with a smaller gap than the best pair so far (or no pair exists yet), record `[prev, x]`.
4. Return the best pair, or `[-1, -1]`.

## Complexity

- **Time:** O(R log log R) for the sieve, R = `right`, plus O(R) for the scan.
- **Space:** O(R) for the sieve.
