# 3145. Find Products of Elements of Big Array

**Difficulty:** Hard · **Tags:** Array, Binary Search, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/find-products-of-elements-of-big-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write every positive integer `1, 2, 3, ...` as its sorted list of powers of two (its set bits, smallest first) and glue the lists into one endless sequence. Each query gives a range of indices (up to about `10^15`) and a modulus; return the product of that range modulo the modulus.

## Idea

Every element is a power of two, so the product of a range is `2^E`, where `E` is the sum of the **exponents** in the range. With a prefix function `P(k)` = sum of exponents of the first `k` elements, each query is `2^(P(r + 1) - P(l)) mod m`, done by fast exponentiation.

To compute `P(k)`:

1. The number `x` contributes `popcount(x)` elements. Counting how many numbers in `0..x` have bit `b` set is a closed formula (bit `b` repeats a pattern of `2^b` zeros then `2^b` ones), so `bits(x)`, the total number of set bits over `1..x`, and `exps(x)`, the sum of their positions, both take O(log x).
2. `bits(x)` grows with `x`, so binary search for the largest `x` with `bits(x) <= k`. The first `bits(x)` elements are exactly the lists of `1..x`, contributing `exps(x)`.
3. The remaining `k - bits(x)` elements are the smallest set bits of `x + 1`; add their positions.

## Steps

1. Implement `onesAtBit(x, b) = (x+1) / 2^(b+1) * 2^b + max(0, (x+1) mod 2^(b+1) - 2^b)`.
2. `bits(x)` and `exps(x)` sum that over `b` (weighted by `b` for `exps`).
3. `P(k)`: binary search the largest `x` with `bits(x) <= k`, then add the leftover low bits of `x + 1`.
4. Answer each query with `pow(2, P(r + 1) - P(l), m)` (this gives 0 when `m = 1`).

## Complexity

- **Time:** O(q · log² N), where `N ≈ 10^15`: about 50 binary-search steps, each with a 50-step bit count.
- **Space:** O(1) besides the output.

The exponent sum reaches about `5 · 10^16`, which fits a 64-bit integer but not a JavaScript `number`, so the JS and TS versions use `BigInt`.
