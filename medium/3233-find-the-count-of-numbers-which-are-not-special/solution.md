# 3233. Find the Count of Numbers Which Are Not Special

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a number special if it has exactly two divisors other than itself. Count the numbers in `[l, r]` that are not special.

## Idea

A number with exactly two proper divisors has exactly three divisors in total. Divisors come in pairs `(d, x/d)`, so an odd count means `x` is a perfect square, and three divisors `1, p, p^2` means the square root `p` is prime. So the special numbers are exactly the squares of primes. With `r <= 10^9` the primes involved are at most `sqrt(r) ~ 31623`, which a small sieve of Eratosthenes lists instantly. Count primes `p` with `l <= p^2 <= r` and subtract from the length of the range.

## Steps

1. Let `lim = floor(sqrt(r))` (computed exactly).
2. Sieve primes up to `lim`.
3. Count primes `p` with `p * p >= l` (they are automatically `<= r`).
4. Return `(r - l + 1) - count`.

## Complexity

- **Time:** O(sqrt(r) log log r).
- **Space:** O(sqrt(r)).
