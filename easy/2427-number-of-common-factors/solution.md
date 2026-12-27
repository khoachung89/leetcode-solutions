# 2427. Number of Common Factors

**Difficulty:** Easy · **Tags:** Math, Enumeration, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/number-of-common-factors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two positive integers, count how many positive integers divide both of them.

## Idea

A number divides both `a` and `b` exactly when it divides `g = gcd(a, b)`. So the answer is the number of divisors of `g`. Divisors come in pairs `(i, g / i)` with `i <= sqrt(g)`, so checking `i` up to the square root is enough; a perfect square's root is counted once.

## Steps

1. Compute `g = gcd(a, b)` with Euclid's algorithm.
2. For `i = 1, 2, ...` while `i * i <= g`: if `i` divides `g`, add 2 (for `i` and `g / i`), or 1 when `i * i == g`.
3. Return the count.

## Complexity

- **Time:** O(log(min(a, b)) + sqrt(g)).
- **Space:** O(1).
