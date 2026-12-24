# 3630. Partition Array for Maximum XOR and AND

**Difficulty:** Hard · **Tags:** Array, Math, Greedy, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array (at most 19 numbers) into three groups A, B, C, any of which may be empty, to maximise `XOR(A) + AND(B) + XOR(C)`, where an empty group contributes 0.

## Idea

With `n <= 19`, enumerate the set B directly (2^n choices) and precompute AND and XOR of every subset. The rest R must be split between A and C. Let `t = XOR(R)`; then `XOR(C) = t ^ XOR(A)`, and for any `x`, `x + (t ^ x) = t + 2 * (x & ~t)`: bits where `t` is 1 always contribute exactly once, and bits where `t` is 0 contribute twice if `x` has them. So we need the largest value of `XOR(A) & ~t` over subsets A of R, which is the maximum subset XOR of the numbers `r & ~t`. A linear (XOR) basis answers that greedily.

## Steps

1. Precompute `and[mask]` and `xor[mask]` for every subset from the subset without its lowest bit.
2. For each B: `r = complement`, `t = xor[r]`.
3. Insert every `nums[i] & ~t` with `i` in `r` into a XOR basis; take the greedy maximum `mx`.
4. Candidate `and[B] + t + 2 * mx`; keep the best (it can exceed 32 bits).

## Complexity

- **Time:** O(2^n * n * log V), V the value range (about 30 bits).
- **Space:** O(2^n) for the subset tables.
