# 1952. Three Divisors

**Difficulty:** Easy · **Tags:** Math, Enumeration, Number Theory, Prime Factorization, Sieve Theory · [Problem on LeetCode](https://leetcode.com/problems/three-divisors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a positive integer has exactly three positive divisors.

## Idea

Divisors come in pairs `(d, n / d)`. The count is odd only when `n` is a perfect square, because then `sqrt(n)` pairs with itself. Every number above 1 already has the divisors `1` and `n`, so a third one must be `sqrt(n)` and nothing else may divide `n`. That happens exactly when `sqrt(n)` is a prime `p`: the divisors of `p * p` are `1, p, p * p`.

## Steps

1. Compute `r = round(sqrt(n))`. If `r * r != n` (not a square) or `r < 2`, return false.
2. Test `r` for primality by trial division up to `sqrt(r)`.
3. Return whether `r` is prime.

## Complexity

- **Time:** O(n^(1/4)), trial division up to the square root of `sqrt(n)`.
- **Space:** O(1).
