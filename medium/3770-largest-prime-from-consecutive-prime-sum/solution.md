# 3770. Largest Prime from Consecutive Prime Sum

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Look at the running sums 2, 2+3, 2+3+5, ... of the primes in increasing order. Among those sums that are at most `n` and are themselves prime, return the largest, or 0 if there is none.

## Idea

The running sums grow quickly (they pass 500000 after only a few hundred primes), so the work is dominated by building a sieve up to `n`. With the sieve, walk the primes in order, add each to a running total, stop once the total exceeds `n`, and remember the last total that is prime.

## Steps

1. If `n < 2`, return 0.
2. Sieve of Eratosthenes up to `n`.
3. Add primes 2, 3, 5, ... to a running total; stop when it exceeds `n`.
4. Whenever the total is prime, record it as the best answer.

## Complexity

- **Time:** O(n log log n) for the sieve.
- **Space:** O(n) for the sieve.
