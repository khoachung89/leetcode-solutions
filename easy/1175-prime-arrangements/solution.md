# 1175. Prime Arrangements

**Difficulty:** Easy · **Tags:** Math, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/prime-arrangements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the orderings of the numbers 1 to n in which every prime number sits at a prime position (positions counted from 1), modulo 1,000,000,007.

## Idea

If there are `p` primes up to n, there are also exactly `p` prime positions. The condition forces the primes to fill the prime positions, so the non-primes fill the remaining `n - p` positions. The two groups can be ordered independently, which gives `p! * (n - p)!` arrangements. The only real work is counting the primes, which a sieve does quickly.

## Steps

1. Run the sieve of Eratosthenes on `0..n` and count the primes `p`.
2. Multiply `1 * 2 * ... * p` and `1 * 2 * ... * (n - p)`, taking the remainder modulo 1e9+7 after every multiplication.

In JavaScript/TypeScript the products are done with `BigInt`, because a product of two numbers near 1e9 is beyond the range where doubles are exact.

## Complexity

- **Time:** O(n log log n) for the sieve plus O(n) for the factorials.
- **Space:** O(n) for the sieve.
