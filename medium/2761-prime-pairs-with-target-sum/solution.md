# 2761. Prime Pairs With Target Sum

**Difficulty:** Medium · **Tags:** Array, Math, Enumeration, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/prime-pairs-with-target-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

List every pair of primes `[x, y]` with `x <= y` and `x + y = n`, ordered by `x`.

## Idea

Once `x` is chosen, `y = n - x` is forced, and `x <= y` means `x <= n / 2`. So we only need a fast "is this prime?" test for numbers up to `n`, which the sieve of Eratosthenes gives for all of them at once in near-linear time. Then a single scan of `x` from 2 to `n / 2` collects the pairs, already in order.

## Steps

1. If `n < 4`, return an empty list (the smallest prime pair sums to 4).
2. Sieve: mark multiples of each prime `i` with `i * i <= n`, starting at `i * i`.
3. For `x` from 2 to `n / 2`, add `[x, n - x]` when both are prime.

## Complexity

- **Time:** O(n log log n) for the sieve plus O(n) for the scan.
- **Space:** O(n) for the sieve.
