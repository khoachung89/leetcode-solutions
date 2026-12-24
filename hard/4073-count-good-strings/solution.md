# 4073. Count Good Strings

**Difficulty:** Hard · **Tags:** none listed yet · [Problem on LeetCode](https://leetcode.com/problems/count-good-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Strings over `a` and `b` are built from single-letter blocks of odd length, and two built strings may be glued when the letters at the seam differ. Count the strings of length `n` that can be built, modulo 10^9 + 7, for `n` up to 10^15.

## Idea
Gluing only at a change of letter means the blocks are exactly the maximal runs of the result. Conversely any string whose maximal runs all have odd length is built by gluing its runs one by one. So we count a/b strings whose runs all have odd length: choose the first letter (2 ways) and a composition of `n` into odd parts (the run lengths; letters then alternate).

Compositions of `n` into odd parts satisfy `C(n) = C(n-1) + C(n-2)` (the first part is 1, or the first part is at least 3 and we can shrink it by 2), with `C(1) = C(2) = 1`: they are the Fibonacci numbers. The answer is `2 * F(n) mod p`, and fast doubling computes `F(n)` in O(log n):

- `F(2m) = F(m) * (2F(m+1) - F(m))`
- `F(2m+1) = F(m)^2 + F(m+1)^2`

## Steps
1. Compute `(F(n), F(n+1))` modulo `p` recursively by halving `n`.
2. Return `2 * F(n) mod p`.

In JS/TS the arithmetic uses BigInt because products of residues exceed 2^53.

## Complexity
- **Time:** O(log n).
- **Space:** O(log n) recursion depth (about 50).
