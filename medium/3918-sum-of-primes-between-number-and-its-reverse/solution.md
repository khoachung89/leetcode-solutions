# 3918. Sum of Primes Between Number and Its Reverse

**Difficulty:** Medium · **Tags:** Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Reverse the decimal digits of `n` (trailing zeros of `n` disappear, so `10` becomes `1`), then add up every prime between `n` and its reverse, both ends included.

## Idea
Two small, separate tasks. Reversing is done digit by digit (or on the string). The interval lies inside `[1, 1000]`, so a sieve of Eratosthenes up to the larger end marks every prime cheaply; then sum the marked values in the interval. Remember that 1 is not prime.

## Steps
1. `r` = digits of `n` reversed; `lo = min(n, r)`, `hi = max(n, r)`.
2. Sieve up to `hi`: for each prime `p` with `p * p <= hi`, cross out `p*p, p*p + p, ...`.
3. Sum the values in `[lo, hi]` that are still marked prime (from 2 up).

## Complexity
- **Time:** O(h log log h) with `h = max(n, r) <= 1000`.
- **Space:** O(h).
