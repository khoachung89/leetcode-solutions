# 3658. GCD of Odd and Even Sums

**Difficulty:** Easy · **Tags:** Math, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/gcd-of-odd-and-even-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the first `n` odd numbers and the first `n` even numbers, sum each group, and return the GCD of the two sums.

## Idea

The first `n` odd numbers sum to `n^2`, the first `n` even numbers to `n(n+1)`. Their GCD is `n * gcd(n, n+1) = n`, because consecutive integers are coprime. The code still computes the GCD with Euclid's algorithm, which makes the identity easy to check.

## Steps

1. `a = n * n`, `b = n * (n + 1)`.
2. Return `gcd(a, b)` (equal to `n`).

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
