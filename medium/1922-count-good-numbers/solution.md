# 1922. Count Good Numbers

**Difficulty:** Medium · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/count-good-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the digit strings of length `n` (leading zeros allowed) whose digits at even indexes are even and whose digits at odd indexes are prime, modulo `10^9 + 7`. `n` can be as large as 10^15.

## Idea
Positions are independent, so the product rule applies: every even index has 5 choices (0, 2, 4, 6, 8) and every odd index has 4 (2, 3, 5, 7). There are `ceil(n/2)` even indexes and `floor(n/2)` odd ones, so the answer is `5^ceil(n/2) · 4^floor(n/2) mod (10^9 + 7)`. Exponents near 10^15 need fast exponentiation by squaring.

## Steps
1. `even = (n + 1) / 2`, `odd = n / 2` (integer division).
2. Compute `5^even` and `4^odd` modulo `10^9 + 7` by repeated squaring: square the base each step and multiply it into the result when the current exponent bit is 1.
3. Return their product modulo `10^9 + 7`.

JavaScript and TypeScript use `BigInt` because products of two residues exceed 2^53; C# uses `long`.

## Complexity
- **Time:** O(log n).
- **Space:** O(1).
