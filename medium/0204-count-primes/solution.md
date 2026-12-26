# 204. Count Primes

**Difficulty:** Medium · **Tags:** Array, Math, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/count-primes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return how many prime numbers are strictly smaller than a given non-negative integer `n`.

## Idea

Testing each number for primality separately costs about O(n·√n). The sieve of Eratosthenes turns the question around: instead of asking "is `x` prime?", every prime crosses out its own multiples. Whatever is never crossed out is prime.

Two refinements make it fast. A prime `p` only needs to start crossing out at `p·p`, because any smaller multiple `k·p` with `k < p` has a smaller prime factor that already crossed it out. For the same reason, once `p·p ≥ n` there is nothing left to cross out.

## Steps

1. If `n < 3`, return 0 (there is no prime below 2).
2. Make a boolean array of size `n`, all "not crossed".
3. For `i` from 2 to `n - 1`: if `i` is not crossed, it is prime: count it and cross out `i·i, i·i + i, ...` below `n`.
4. Return the count.

C# computes `i * i` in `long` so that large `i` cannot overflow before the bound check.

## Complexity

- **Time:** O(n log log n).
- **Space:** O(n) for the sieve.
