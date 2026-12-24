# 3336. Find the Number of Subsequences With Equal GCD

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ordered pairs of non-empty subsequences that use disjoint indices and have the same GCD. The answer is taken modulo 10^9 + 7.

## Idea

Each element has three fates: it goes into the first subsequence, into the second one, or into neither. All we need to remember about a partial choice is the pair of running GCDs `(a, b)`, where 0 stands for "still empty" (handy because `gcd(0, x) = x`). Values are at most 200, so there are at most 201 x 201 states.

## Steps

1. `dp[0][0] = 1`, all other states 0.
2. For each `x`, start `next` as a copy of `dp` (x skipped). For every state `(a, b)` with count `v`, add `v` to `next[gcd(a, x)][b]` and to `next[a][gcd(b, x)]`.
3. Precompute `gcd(v, x)` for all `v` once per element so the inner loop is a table lookup.
4. The answer is the sum of `dp[g][g]` for `g >= 1` (both subsequences non-empty with equal GCD).

## Complexity

- **Time:** O(n · m²), where `m` is the largest value.
- **Space:** O(m²).
