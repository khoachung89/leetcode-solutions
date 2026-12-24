# 3850. Count Sequences to K

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Memoization, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/count-sequences-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Start at 1. For each array value (1 to 6), multiply by it, divide by it, or do nothing. Count the choice sequences whose final exact rational value is `k`.

## Idea
Every value 1..6 is a product of the primes 2, 3, 5, so the running value is always `2^a * 3^b * 5^c` with integer (possibly negative) exponents. Multiplying adds the value's exponent vector, dividing subtracts it, leaving keeps it. So we count walks in a small 3-D lattice: `|a| <= 2n`, `|b|, |c| <= n`, at most 77 * 39 * 39 states for `n = 19`.

`k` must itself be `2^x * 3^y * 5^z`; any other prime factor makes the answer 0. A choice on a value of 1 changes nothing, but the three choices still count as different sequences.

## Steps
1. Factor `k` into exponents of 2, 3, 5; return 0 if anything else is left.
2. DP map from exponent vector to number of ways, starting with `(0,0,0) -> 1`.
3. For each value, each state spreads its count to itself, `+vector` and `-vector`.
4. Return the count at `k`'s vector.

## Complexity
- **Time:** O(n * S) with `S` the number of reachable states (at most about 117,000).
- **Space:** O(S).
