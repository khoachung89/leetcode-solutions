# 2521. Distinct Prime Factors of Product of Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Number Theory, Prime Factorization · [Problem on LeetCode](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count how many different primes divide the product of all numbers in an array.

## Idea

The product can be astronomically large, but we never need it: a prime divides a product exactly when it divides one of the factors. So the answer is the number of distinct primes found among the factorizations of the individual numbers. Each number is at most 1000, so trial division up to its square root is instant. Whatever remains above 1 after dividing out the small primes is itself a prime.

## Steps

1. Keep a set of primes.
2. For every number `x`, try divisors `p = 2, 3, ...` while `p * p <= x`; when `p` divides `x`, add it to the set and divide it out completely.
3. If `x > 1` remains, add it too.
4. Return the size of the set.

## Complexity

- **Time:** O(n * sqrt(M)), with M = 1000 the largest value.
- **Space:** O(number of distinct primes), at most 168 below 1000.
