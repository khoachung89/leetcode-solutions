# 1201. Ugly Number III

**Difficulty:** Medium · **Tags:** Math, Binary Search, Combinatorics, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor, Inclusion-Exclusion Principle · [Problem on LeetCode](https://leetcode.com/problems/ugly-number-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Here an "ugly" number is a positive integer divisible by at least one of three given numbers `a`, `b`, `c`. Return the `n`-th smallest such number (the answer is at most 2·10^9).

## Idea

Generating the numbers one by one is far too slow for `n` up to 10^9. Instead ask the opposite question: for a value `x`, how many ugly numbers are `<= x`? That count is easy with inclusion-exclusion over multiples:

`f(x) = x/a + x/b + x/c - x/lcm(a,b) - x/lcm(a,c) - x/lcm(b,c) + x/lcm(a,b,c)` (integer division).

`f` never decreases as `x` grows, so the answer is the smallest `x` with `f(x) >= n`, which binary search finds. That smallest `x` is automatically ugly: if it were not, `f(x - 1) = f(x)` and `x - 1` would be smaller.

## Steps

1. Compute the pairwise lcms and the triple lcm with `lcm(x, y) = x / gcd(x, y) * y`. In languages with fixed-size numbers, cap them at a value above 2·10^9 (a multiple that large contributes 0 anyway), which avoids overflow.
2. Binary search `x` in `[1, 2·10^9]`: if `f(mid) >= n` move `hi` to `mid`, otherwise `lo` to `mid + 1`.
3. Return `lo`.

## Complexity

- **Time:** O(log(2·10^9)) ≈ 31 steps, each O(1), plus the gcd computations.
- **Space:** O(1).
