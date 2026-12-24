# 2584. Split the Array to Make Coprime Products

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Number Theory, Prime Factorization · [Problem on LeetCode](https://leetcode.com/problems/split-the-array-to-make-coprime-products/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the smallest index `i` (before the last element) such that the product of `nums[0..i]` and the product of `nums[i+1..]` share no common divisor greater than 1. Return `-1` if no such index exists.

## Idea

The products are far too large to compute, but we do not need them: two products are coprime exactly when no prime divides both, that is, when no prime appears on both sides of the cut. So think of each prime as an interval from the first to the last index whose value it divides. A cut after `i` is valid exactly when it crosses none of these intervals.

This is the same shape as partition labels (problem 763): scan left to right while keeping `reach`, the furthest last occurrence of any prime met so far. The first index where `reach == i` (and `i < n - 1`) is the answer.

Factorising each value by trial division up to its square root costs at most about 1000 steps for values up to 10^6, which is fine for 10^4 numbers. A smallest-prime-factor sieve is the alternative when there are more numbers.

## Steps

1. Factorise each `nums[i]` into its distinct primes.
2. Record `last[p]`, the largest index whose value is divisible by `p`.
3. Scan `i` from 0 to `n - 2`: update `reach = max(reach, last[p])` for each prime `p` of `nums[i]`; if `reach == i`, return `i`.
4. Return `-1`.

## Complexity

- **Time:** O(n * sqrt(M)) where `M` is the largest value (factorisation dominates).
- **Space:** O(n log M) for the factor lists and the map.
