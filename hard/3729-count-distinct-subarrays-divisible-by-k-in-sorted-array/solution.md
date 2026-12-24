# 3729. Count Distinct Subarrays Divisible by K in Sorted Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a sorted array, count the distinct value sequences among subarrays whose sum is divisible by `k` (equal sequences at different positions count once).

## Idea

First count all good subarrays by position with prefix-sum remainders. Then remove the double counting. Because the array is sorted, a subarray that contains two different values is pinned down by its values: each value occupies one consecutive block, and a sequence spanning several blocks can only start at the end of its first block and stop at the start of its last block. Repeats therefore come only from runs of a single value `v`: inside a block of `c` copies, the sequence of `L` copies appears `c - L + 1` times but must count once, so subtract `c - L` whenever `v * L` is divisible by `k`.

## Steps

1. Count pairs of equal prefix remainders modulo `k` (including the empty prefix).
2. Split the array into blocks of equal values; for a block of value `v` and size `c`, for every `L` in `1..c` with `(v * L) % k == 0` subtract `c - L`.
3. Return the result as a 64-bit integer.

## Complexity

- **Time:** O(n) expected.
- **Space:** O(n) for the remainder counts.
