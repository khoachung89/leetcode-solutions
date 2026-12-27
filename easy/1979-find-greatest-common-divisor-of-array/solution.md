# 1979. Find Greatest Common Divisor of Array

**Difficulty:** Easy · **Tags:** Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/find-greatest-common-divisor-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the greatest common divisor of the smallest and the largest value in an array of positive integers.

## Idea

Only two numbers matter: find the minimum and maximum in one pass, then apply Euclid's algorithm, which replaces `(a, b)` with `(b, a mod b)` until `b` is 0. The remaining `a` is the GCD.

## Steps

1. `a = min(nums)`, `b = max(nums)`.
2. While `b != 0`: `(a, b) = (b, a % b)`.
3. Return `a`.

## Complexity

- **Time:** O(n + log(max)): one scan plus Euclid's logarithmic number of steps.
- **Space:** O(1).
