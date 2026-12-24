# 3757. Number of Effective Subsequences

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Bit Manipulation, Combinatorics · [Problem on LeetCode](https://leetcode.com/problems/number-of-effective-subsequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The strength of the array is the OR of all its elements. Count the subsequences whose removal makes the OR of the remaining elements strictly smaller, modulo 10^9 + 7.

## Idea

Count the complement. Removing a subsequence leaves a set `R`; removal fails to lower the strength exactly when `OR(R)` is still the full OR `T`. So the answer is `2^n` minus the number of sets `R` with `OR(R) = T`.

Counting sets with OR exactly `T` is hard directly, but counting sets with OR *inside* a mask is easy: if `g(mask)` numbers are submasks of `mask`, any subset of them works, giving `2^g(mask)` sets. Inclusion-exclusion over the bits of `T` then gives the exact count: `sum over mask ⊆ T of (-1)^(bits of T missing from mask) * 2^g(mask)`.

`g` for every mask comes from a sum-over-subsets DP. Only the bits present in `T` matter (at most 20 for values up to about 10^6), so compress every number to those bits first.

## Steps

1. Compute `T`, the OR of all numbers, and list its set bits.
2. Compress each number to those bits and count how many numbers have each compressed value.
3. Run the sum-over-subsets DP so `g[mask]` counts the numbers inside `mask`.
4. Sum `±2^g[mask]` over all masks (minus when an odd number of `T`'s bits are missing) to get the kept sets with full OR.
5. Return `2^n` minus that count, modulo the prime.

## Complexity

- **Time:** O(n * b + b * 2^b), with b ≤ 20 bits in T
- **Space:** O(2^b + n)
