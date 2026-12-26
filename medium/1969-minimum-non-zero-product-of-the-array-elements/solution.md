# 1969. Minimum Non-Zero Product of the Array Elements

**Difficulty:** Medium · **Tags:** Math, Greedy, Recursion · [Problem on LeetCode](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take all numbers from 1 to `2^p - 1`. We may repeatedly swap a bit at the same position between two of the numbers. Find the smallest positive product the numbers can reach, modulo 10^9 + 7.

## Idea

Swaps keep the number of 1 bits at each position unchanged, so the total sum is fixed. For a fixed sum, a product is smallest when the values are pushed as far apart as possible, but no number may become 0 (the product must stay non-zero). Let `top = 2^p - 1` (all ones). Pair every `x` in `1..top-1` with its bitwise complement `top - x`: the two share no 1 bits, so we can move bits between them freely, and in particular turn the pair into `1` and `top - 1` (the sum `top` is kept). The `2^p - 2` numbers below `top` form `2^(p-1) - 1` such pairs, and `top` itself is left alone. So the answer is `top * (top - 1)^(2^(p-1) - 1)`, computed with fast modular exponentiation (the exponent is huge, up to about 5.8 * 10^17). Reduce the bases modulo 10^9 + 7 before multiplying so that 64-bit products never overflow.

## Steps

1. `top = 2^p - 1`, `pairs = 2^(p-1) - 1`.
2. Compute `(top - 1)^pairs mod M` by repeated squaring.
3. Multiply by `top mod M` and return the result modulo M.

## Complexity

- **Time:** O(p), the exponent has p - 1 bits.
- **Space:** O(1).
