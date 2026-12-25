# 2572. Count the Number of Square-Free Subsets

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming, Bit Manipulation, Number Theory, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-square-free-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Every value is between 1 and 30. Count the non-empty groups of positions whose values multiply to a number with no repeated prime factor, modulo 10^9 + 7.

## Idea
A product is square-free exactly when each chosen value is itself square-free and no prime divides two chosen values. Only ten primes are below 30, so a value's prime factors fit in a 10-bit mask, and a valid selection is a set of values with pairwise disjoint masks. Three consequences:
- Values like 4, 8, 9, 12 contain a square and can never be chosen.
- A value other than 1 can appear at most once in a valid selection (two copies would share their primes), but there are `count[x]` ways to pick which copy.
- The value 1 has mask 0 and can be added freely: every subset of the ones multiplies the count by 2.

So run a 0/1 knapsack over the distinct values 2..30 where the "weight" is the prime mask: `dp[s]` counts selections whose used primes are exactly `s`. For value `x` with mask `m`, every `s` containing `m` gains `dp[s without m] * count[x]`. Iterating `s` downwards makes each value used at most once.

## Steps
1. Count how many times each value 1..30 occurs.
2. `dp[0] = 1`. For each square-free value `x` in 2..30 that occurs, with mask `m`, for `s` from 1023 down to 0 with `m ⊆ s`: `dp[s] += dp[s ^ m] * count[x]`.
3. Sum all `dp[s]`, multiply by `2^count[1]`, subtract 1 for the empty selection, all modulo 10^9 + 7.

## Complexity
- **Time:** O(n + 29 · 2^10), effectively O(n).
- **Space:** O(2^10).
