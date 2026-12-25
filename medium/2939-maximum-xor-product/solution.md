# 2939. Maximum Xor Product

**Difficulty:** Medium · **Tags:** Math, Greedy, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-product/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given `a`, `b` and `n`, choose any `x` with `0 <= x < 2^n` to make `(a XOR x) * (b XOR x)` as large as possible, and return that maximum modulo `10^9 + 7`.

## Idea

`x` only touches the lowest `n` bits, so the bits from position `n` upward of both factors are fixed. For each lower bit, look at `a` and `b`:

- If they have the same bit, `x` can turn it to 1 in both factors (choose the matching bit of `x`). That raises both factors, so always do it.
- If they differ, exactly one factor ends with a 1 there, whatever `x` is. The sum of the two factors is then fixed, and a product with a fixed sum is largest when the factors are as close as possible. Going from the highest bit down, give the 1 to the factor that is currently smaller (on a tie, either one; after that the two are unequal and the rule decides).

The factors reach `2^50`, so compute them exactly (64-bit integers, or BigInt in JavaScript) and take the modulus only at the end.

## Steps

1. `ax = a` and `bx = b` with their low `n` bits cleared.
2. For `i` from `n - 1` down to 0: if bit `i` of `a` equals bit `i` of `b`, set it in both; otherwise set it in whichever of `ax`, `bx` is smaller (in `ax` on a tie).
3. Return `(ax mod M) * (bx mod M) mod M`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
