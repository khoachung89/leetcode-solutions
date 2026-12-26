# 1006. Clumsy Factorial

**Difficulty:** Medium · **Tags:** Math, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/clumsy-factorial/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n, n-1, ..., 1` with the operators `*`, `/`, `+`, `-` placed between them in that repeating order, evaluate with normal precedence and integer division that truncates, and return the value.

## Idea

Because `*` and `/` bind tighter than `+` and `-`, the expression splits into groups of four numbers `k, k-1, k-2, k-3`: a product-quotient `k * (k-1) / (k-2)` followed by `+ (k-3)`. Only the first group's product-quotient is added; every later group starts after a `-`, so its product-quotient is subtracted while its `+ (k-3)` is still added. Computing the product-quotient on positive numbers keeps the truncation simple. (A general stack evaluator works too, and the values even follow a short closed form, but the grouping is the clearest.)

## Steps

1. Define `head(k)` = `k`, times `k-1` if `k >= 2`, divided by `k-2` if `k >= 3`.
2. Start with `head(n)`, plus `n - 3` if `n >= 4`.
3. For `k = n-4, n-8, ...` while `k >= 1`: subtract `head(k)` and add `k - 3` if `k >= 4`.
4. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
