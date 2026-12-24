# 1250. Check If It Is a Good Array

**Difficulty:** Hard · **Tags:** Array, Math, Number Theory, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm · [Problem on LeetCode](https://leetcode.com/problems/check-if-it-is-a-good-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether some subset of the positive integers, each multiplied by any integer (positive, negative or zero), can add up to exactly 1.

## Idea

Integer combinations of a set of numbers produce exactly the multiples of their greatest common divisor (Bézout's identity). So 1 is reachable if and only if the gcd of the whole array is 1. Using more numbers can only lower the gcd, so taking the whole array is never worse than a subset.

## Steps

1. Fold the array with `g = gcd(g, x)`, starting from `g = 0`.
2. Stop early as soon as `g == 1`.
3. Return whether `g == 1`.

## Complexity

- **Time:** O(n log M), where M is the largest value (each gcd is logarithmic).
- **Space:** O(1).
