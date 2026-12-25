# 3513. Number of Unique XOR Triplets I

**Difficulty:** Medium · **Tags:** Array, Math, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-unique-xor-triplets-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `1..n`. Count the distinct values of `a ^ b ^ c` over choices of three positions `i <= j <= k` (positions may repeat).

## Idea

Because positions may repeat, `a ^ a ^ b = b`, so every single value is reachable, and with three different values far more. For `n = 1` and `n = 2` you only get the values themselves (1 and 2 distinct results). From `n = 3` on, the values `1..n` are rich enough to reach every number below the next power of two, `2^bits(n)`, and nothing above it because XOR cannot create a higher bit. So the answer is a formula.

## Steps

1. If `n <= 2`, return `n`.
2. Otherwise return `2` raised to the bit length of `n`.

## Complexity

- **Time:** O(log n) to find the bit length.
- **Space:** O(1).
