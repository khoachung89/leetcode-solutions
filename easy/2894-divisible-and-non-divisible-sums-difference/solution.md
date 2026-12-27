# 2894. Divisible and Non-divisible Sums Difference

**Difficulty:** Easy · **Tags:** Math · [Problem on LeetCode](https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the integers `1..n` into those that are multiples of `m` and those that are not. Return the sum of the non-multiples minus the sum of the multiples.

## Idea

A loop over `1..n` works, but there is a closed form. Let `T = n(n+1)/2` be the sum of everything and `D` the sum of the multiples of `m`. The non-multiples sum to `T - D`, so the answer is `(T - D) - D = T - 2D`.

The multiples are `m, 2m, ..., km` with `k = floor(n / m)`, which is `m` times `1 + 2 + ... + k`, so `D = m * k(k+1)/2`.

## Steps

1. `T = n(n+1)/2`.
2. `k = n // m`, `D = m * k(k+1)/2`.
3. Return `T - 2D`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
