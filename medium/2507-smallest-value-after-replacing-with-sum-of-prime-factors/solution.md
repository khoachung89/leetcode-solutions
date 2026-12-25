# 2507. Smallest Value After Replacing With Sum of Prime Factors

**Difficulty:** Medium · **Tags:** Math, Simulation, Number Theory, Prime Factorization, Primality Test, Sieve Theory, Prime Number Sieve · [Problem on LeetCode](https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly replace a number by the sum of its prime factors, counted with multiplicity (so 12 = 2·2·3 becomes 7). Return the smallest value the number ever reaches.

## Idea

For a composite `n`, the sum of its prime factors is at most `n`, and strictly smaller except for `n = 4` (2 + 2 = 4). So the sequence strictly decreases until it hits a prime (which maps to itself) or 4 (which also maps to itself). The final value is therefore the smallest, and we can stop the first time the sum equals the number. The sequence drops fast, so plain trial division up to `sqrt(n)` at each step is enough.

## Steps

1. Factor `n` by trial division, adding each prime factor every time it divides.
2. If a leftover greater than 1 remains, it is a prime factor too; add it.
3. If the sum equals `n`, return `n`; otherwise set `n` to the sum and repeat.

## Complexity

- **Time:** O(sqrt(n) · steps); the number of steps is small (the value falls quickly, roughly logarithmically).
- **Space:** O(1).
