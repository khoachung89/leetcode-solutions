# 4126. Count Valid K-Distance Strings

**Difficulty:** Medium · **Tags:** Math, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/count-valid-k-distance-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the lowercase strings of length `n` in which every character differs from the character `k` positions after it, modulo `10^9 + 7`.

## Idea
Fill the string from left to right. Each of the first `k` positions has no earlier partner, so it can be any of 26 letters. Every later position `i` has exactly one constraint, `s[i] != s[i - k]`, and that partner is already fixed, so it has exactly 25 choices regardless of what came before. By the product rule the count is `26^k * 25^(n-k)`. (Equivalently, the positions split into `k` chains `i, i+k, i+2k, ...`, each chain being a path where neighbours must differ.)

## Steps
1. Compute `26^k mod M` and `25^(n-k) mod M` with fast exponentiation.
2. Return their product modulo `M`.

## Complexity
- **Time:** O(log n).
- **Space:** O(1).
