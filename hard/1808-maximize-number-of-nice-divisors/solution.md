# 1808. Maximize Number of Nice Divisors

**Difficulty:** Hard · **Tags:** Math, Recursion, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/maximize-number-of-nice-divisors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Choose a positive integer with at most a given number of prime factors (counted with repetition). A divisor is "nice" when it is divisible by every distinct prime of the number. Return the largest possible count of nice divisors, modulo 10^9 + 7.

## Idea

If the number is `p1^e1 * p2^e2 * ... * pk^ek`, a nice divisor must take each prime between 1 and `ei` times, so there are `e1 * e2 * ... * ek` of them. The question becomes: split `primeFactors` into positive parts with the largest product. This is the classic integer break: use as many 3s as possible, never leave a 1 (turn `3 + 1` into `2 + 2`), and use a 2 when the remainder is 2. Because `primeFactors` reaches 10^9, raise 3 to the needed power with fast modular exponentiation.

## Steps

1. If `primeFactors <= 3`, the best is the number itself (a single part).
2. Let `q, r = divmod(primeFactors, 3)`.
3. `r == 0`: `3^q`. `r == 1`: `3^(q-1) * 4`. `r == 2`: `3^q * 2`. All modulo 10^9 + 7.

## Complexity

- **Time:** O(log primeFactors) for the modular power.
- **Space:** O(1). JavaScript and TypeScript use `BigInt` for the multiplications, since products of two residues exceed 2^53.
