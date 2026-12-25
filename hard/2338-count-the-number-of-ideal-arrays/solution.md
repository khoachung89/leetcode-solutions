# 2338. Count the Number of Ideal Arrays

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Combinatorics, Number Theory, Prime Factorization, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-ideal-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count arrays of length `n` with values in `1..maxValue` where every element divides the next one. Return the count modulo `10^9 + 7`.

## Idea

Fix the last value `v` and write `v = p1^e1 · p2^e2 · ...`. Walking from the first element (any divisor) to `v`, each step multiplies by some integer, so the array is described by how the factors of `v` are handed out over the positions: the first element gets some copies of each prime and each of the `n - 1` steps gets some more. For one prime with exponent `e`, that is splitting `e` identical items into `n` ordered parts, which is stars and bars: `C(n - 1 + e, e)`. Different primes are independent, so the number of ideal arrays ending in `v` is the product of `C(n - 1 + e_i, e_i)` over its primes.

Since `maxValue <= 10^4`, no exponent exceeds 13, so only 14 binomials are ever needed. Compute them with factorials and modular inverses (Fermat's little theorem), factor every `v` with a smallest-prime-factor sieve, and sum the products.

## Steps

1. Precompute factorials and inverse factorials up to `n + 13`.
2. Precompute `ways[e] = C(n - 1 + e, e)` for `e = 0..13`.
3. Build a smallest-prime-factor sieve up to `maxValue`.
4. For each `v` in `1..maxValue`, factor it and multiply `ways[e]` over its prime exponents.
5. Return the sum of these products modulo `10^9 + 7`.

## Complexity

- **Time:** O(n + maxValue · log maxValue): factorial tables plus factoring every value.
- **Space:** O(n + maxValue) for the tables and the sieve.
