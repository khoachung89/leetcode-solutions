# 2438. Range Product Queries of Powers

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/range-product-queries-of-powers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write `n` as the shortest sorted list of powers of two that adds up to it. For each query `[l, r]`, return the product of the list entries from `l` to `r`, modulo 10^9 + 7.

## Idea

The shortest such list is exactly the set bits of `n` (its binary form), sorted from the lowest bit up, so it has at most 31 entries. Multiplying powers of two adds their exponents: `2^a * 2^b = 2^(a + b)`. So keep a prefix sum of the exponents; a query becomes `2^(prefix[r + 1] - prefix[l])`. The largest exponent sum is `0 + 1 + ... + 30 = 465`, so a small table of powers of two modulo 10^9 + 7, built by doubling, answers every query with no big multiplications (which matters in JavaScript, where products of two large residues lose precision).

## Steps

1. For each bit `b` from 0 to 30 that is set in `n`, append `b` to the exponent list and extend the prefix sums.
2. Build `pow2[e] = 2^e mod (10^9 + 7)` for `e` up to the total exponent sum.
3. For each query `[l, r]`, answer `pow2[prefix[r + 1] - prefix[l]]`.

## Complexity

- **Time:** O(log n + q).
- **Space:** O(log² n) for the power table (at most 466 entries), plus the output.
