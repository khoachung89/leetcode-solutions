# 1735. Count Ways to Make Array With Product

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Combinatorics, Number Theory, Prime Factorization, Fermat's Little Theorem · [Problem on LeetCode](https://leetcode.com/problems/count-ways-to-make-array-with-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `(n, k)`, count the arrays of `n` positive integers whose product is exactly `k`, modulo `10^9 + 7`.

## Idea

Write `k = p1^e1 * p2^e2 * ...`. An array has product `k` exactly when, for every prime `p`, the exponents of `p` in its `n` entries add up to that prime's exponent `e`. Different primes are independent, so the count is a product over primes. For one prime, distributing `e` identical copies over `n` slots (some slots may get none) is the classic stars and bars count `C(n - 1 + e, e)`.

Since `k <= 10^4`, every exponent is at most 13. So only `C(m, j)` with `j <= 13` is needed, and a Pascal's triangle with 14 columns gives all of them using additions only, with no modular inverses.

## Steps

1. Build `comb[i][j]` for `i < maxN + 13` and `j <= 13` with Pascal's rule, modulo `10^9 + 7`.
2. For each query, factor `k` by trial division up to `sqrt(k)`.
3. For each prime with exponent `e`, multiply the answer by `comb[n - 1 + e][e]`.
4. A leftover factor greater than 1 is a prime with exponent 1, contributing `C(n, 1) = n`.

## Complexity

- **Time:** O(maxN * 13 + q * sqrt(k)).
- **Space:** O(maxN * 13) for the table.
