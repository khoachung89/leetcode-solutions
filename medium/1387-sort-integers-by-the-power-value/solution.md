# 1387. Sort Integers by The Power Value

**Difficulty:** Medium · **Tags:** Dynamic Programming, Memoization, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-integers-by-the-power-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The power of an integer is how many steps of the Collatz rule (halve if even, else `3x + 1`) it takes to reach 1. Sort the integers in `[lo, hi]` by power, breaking ties by value, and return the `k`-th one.

## Idea

Collatz sequences of different starting numbers merge quickly, so the same tails are walked again and again. Memoize: walk from `x` until reaching a number whose power is known, then assign powers to the walked numbers in reverse (each one more than the next). Afterwards sort the range by the pair `(power, value)`.

## Steps

1. Keep a memo map with `power(1) = 0`.
2. To compute `power(x)`, follow the rule and record the path until a known value; fill the path backwards.
3. Sort `lo..hi` by `(power, value)` and return the element at index `k - 1`.

## Complexity

- **Time:** O(m log m) for the sort with `m = hi - lo + 1`, plus the memoized walks, which are short in practice.
- **Space:** O(size of the memo), proportional to the distinct numbers visited.
