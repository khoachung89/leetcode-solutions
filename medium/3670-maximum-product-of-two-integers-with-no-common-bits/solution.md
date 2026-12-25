# 3670. Maximum Product of Two Integers With No Common Bits

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick two entries at different positions whose bitwise AND is zero and make their product as large as possible; return 0 when no such pair exists.

## Idea

Two numbers share no bit exactly when the second one is a submask of the complement of the first. So for every value `x` we want the largest number in the array that fits inside `full ^ x`, where `full` has every bit that can occur set. A "sum over subsets" DP computes, for every mask at once, the largest array value that is a submask of it: start with `best[v] = v` for the values present, then for each bit let every mask that has the bit inherit the answer of the mask without it.

A value never pairs with itself (it is positive, so `x & x != 0`), so the index restriction takes care of itself.

## Steps

1. Let `bits` be the bit length of the maximum, `size = 2^bits`, `full = size - 1`.
2. `best[v] = v` for every value `v` in the array, 0 elsewhere.
3. For each bit `b` and each mask containing `b`: `best[mask] = max(best[mask], best[mask ^ b])`.
4. Answer: the maximum of `x * best[full ^ x]` over all `x` (use 64-bit arithmetic).

## Complexity

- **Time:** O(n + B · 2^B), with B = 20 for values up to 10^6.
- **Space:** O(2^B).
